import React, { useMemo, useState } from 'react'
import { Card, Tag, Button, Space, Popconfirm, App } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { users as seedUsers, User } from '../../data/users'
import DataTable from '../../components/DataTable'
import SearchBar from '../../components/SearchBar'
import DrawerForm, { DrawerField } from '../../components/DrawerForm'

type UserForm = Pick<User, 'name'|'email'|'role'|'status'>

const roleOptions = ['Admin','Editor','Viewer'].map(x => ({ label: x, value: x }))
const statusOptions = ['Active','Invited','Suspended'].map(x => ({ label: x, value: x }))

const userSchema: DrawerField<UserForm>[] = [
  { name: 'name',   label: 'Name',   type: 'text',    placeholder: 'Full name', rules: [{ required: true }] },
  { name: 'email',  label: 'Email',  type: 'email',   placeholder: 'name@example.com', rules: [{ required: true, type: 'email' }] },
  { name: 'role',   label: 'Role',   type: 'select',  options: roleOptions, rules: [{ required: true }] },
  { name: 'status', label: 'Status', type: 'select',  options: statusOptions, rules: [{ required: true }] },
]

const Users: React.FC = () => {
  const { message, modal } = App.useApp()

  // dữ liệu (demo giữ local state)
  const [rows, setRows] = useState<User[]>(() => seedUsers)
  const [globalQuery, setGlobalQuery] = useState('')

  // Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)

  const data = useMemo(() => rows, [rows])

  const columns: ColumnsType<User> = [
    { title: 'Name', dataIndex: 'name', key: 'name', ellipsis: true, sorter: (a,b)=>a.name.localeCompare(b.name) },
    { title: 'Email', dataIndex: 'email', key: 'email', ellipsis: true, responsive: ['sm'], sorter: (a,b)=>a.email.localeCompare(b.email) },
    { title: 'Role', dataIndex: 'role', key: 'role', responsive: ['md'], render: (r) => <Tag>{r}</Tag>, sorter: (a,b)=>a.role.localeCompare(b.role) },
    { title: 'Status', dataIndex: 'status', key: 'status',
      render: (s) => <Tag color={s === 'Active' ? 'green' : s === 'Invited' ? 'blue' : 'orange'}>{s}</Tag>,
      sorter: (a,b)=>a.status.localeCompare(b.status)
    },
    {
      title: 'Actions',
      key: 'actions',
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button size="small" onClick={() => onEdit(record)}>Edit</Button>
          <Popconfirm
            title="Delete user"
            description={`Are you sure to delete ${record.name}?`}
            onConfirm={() => onDelete(record.id)}
          >
            <Button size="small" danger>Delete</Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  const onCreate = () => {
    setEditing(null)
    setDrawerOpen(true)
  }

  const onEdit = (record: User) => {
    setEditing(record)
    setDrawerOpen(true)
  }

  const onDelete = (id: string) => {
    setRows(prev => prev.filter(x => x.id !== id))
    message.success('Deleted')
  }

  const handleSubmit = (values: UserForm) => {
    if (editing) {
      // update
      setRows(prev => prev.map(x => x.id === editing.id ? { ...x, ...values } : x))
      message.success('Updated')
    } else {
      // create
      const newUser: User = {
        id: String(Date.now()),
        ...values,
      }
      setRows(prev => [newUser, ...prev])
      message.success('Created')
    }
    setDrawerOpen(false)
  }

  return (
    <Card
      title="Users"
      extra={
        <Space>
          <SearchBar value={globalQuery} onChange={setGlobalQuery} placeholder="Search users..." />
          <Button type="primary" onClick={onCreate}>New User</Button>
        </Space>
      }
    >
      <DataTable<User>
        data={data}
        columns={columns}
        searchableColumns={['name','email','role','status']}
        globalSearch={globalQuery}
        globalSearchFields={['name','email','role','status']}
        defaultSort={{ field: 'name', order: 'ascend' }}
        pageSize={8}
        scrollX={900}
        rowKey="id"
      />

      {/* Drawer Form dùng chung */}
      <DrawerForm<UserForm>
        open={drawerOpen}
        title={editing ? `Edit: ${editing.name}` : 'Create User'}
        onClose={() => setDrawerOpen(false)}
        schema={userSchema}
        initialValues={editing ? {
          name: editing.name,
          email: editing.email,
          role: editing.role,
          status: editing.status,
        } : undefined}
        onSubmit={handleSubmit}
        submitText={editing ? 'Update' : 'Create'}
      />
    </Card>
  )
}

export default Users

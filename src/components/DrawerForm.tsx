import React, { useEffect } from 'react'
import { Drawer, Form, Input, InputNumber, Select, DatePicker, Switch, Button, Space } from 'antd'
import type { Rule } from 'antd/es/form'

export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'textarea'
  | 'number'
  | 'select'
  | 'date'
  | 'switch'

export type DrawerField<T extends object = any> = {
  name: keyof T & string
  label: string
  type: FieldType
  placeholder?: string
  options?: { label: string; value: any }[]
  rules?: Rule[]
  inputProps?: Record<string, any>
}

export type DrawerFormProps<T extends object = any> = {
  open: boolean
  title: string
  width?: number
  onClose: () => void
  initialValues?: Partial<T>
  schema: DrawerField<T>[]
  onSubmit: (values: T) => void
  submitText?: string
}

const DrawerForm = <T extends Record<string, any>>(props: DrawerFormProps<T>) => {
  const { open, title, width = 480, onClose, initialValues, schema, onSubmit, submitText = 'Save' } = props
  const [form] = Form.useForm<T>()

  useEffect(() => {
    if (open) {
      form.resetFields()
      form.setFieldsValue(initialValues as T)
    }
  }, [open, initialValues, form])

  const renderInput = (field: DrawerField<T>) => {
    const { type, placeholder, options, inputProps } = field

    switch (type) {
      case 'text':
        return <Input placeholder={placeholder} {...inputProps} />
      case 'email':
        return <Input type="email" placeholder={placeholder} {...inputProps} />
      case 'password':
        return <Input.Password placeholder={placeholder} {...inputProps} />
      case 'textarea':
        return <Input.TextArea rows={4} placeholder={placeholder} {...inputProps} />
      case 'number':
        return <InputNumber style={{ width: '100%' }} placeholder={placeholder} {...inputProps} />
      case 'select':
        return <Select options={options} placeholder={placeholder} {...inputProps} />
      case 'date':
        return <DatePicker style={{ width: '100%' }} placeholder={placeholder} {...inputProps} />
      case 'switch':
        // ⚠️ Switch không có 'placeholder' → chỉ truyền inputProps
        return <Switch {...inputProps} />
      default:
        return <Input placeholder={placeholder} {...inputProps} />
    }
  }

  const handleFinish = (values: T) => onSubmit(values)

  return (
    <Drawer
      title={title}
      width={width}
      open={open}
      onClose={onClose}
      destroyOnClose
      styles={{ body: { paddingBottom: 24 } }}
      extra={
        <Space>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="primary" onClick={() => form.submit()}>{submitText}</Button>
        </Space>
      }
    >
      <Form<T> form={form} layout="vertical" onFinish={handleFinish}>
        {schema.map((f) => (
          <Form.Item<T>
            key={f.name}
            name={f.name as any}
            label={f.label}
            rules={f.rules}
            valuePropName={f.type === 'switch' ? 'checked' : 'value'}
          >
            {renderInput(f)}
          </Form.Item>
        ))}
      </Form>
    </Drawer>
  )
}

export default DrawerForm

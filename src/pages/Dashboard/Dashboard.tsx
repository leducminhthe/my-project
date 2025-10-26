import React, { useMemo } from 'react'
import { Card, Statistic, Row, Col, Divider } from 'antd'
import { Column } from '@ant-design/plots'
import { users } from '../../data/users'

const Dashboard: React.FC = () => {
  const total = users.length

  const statusCounts = useMemo(() => {
    const map = new Map<string, number>()
    users.forEach(u => map.set(u.status, (map.get(u.status) ?? 0) + 1))
    return Array.from(map.entries()).map(([status, count]) => ({ status, count }))
  }, [])

  const roleCounts = useMemo(() => {
    const map = new Map<string, number>()
    users.forEach(u => map.set(u.role, (map.get(u.role) ?? 0) + 1))
    return Array.from(map.entries()).map(([role, count]) => ({ role, count }))
  }, [])

  const columnCommon = {
    autoFit: true,
    height: 300,
    padding: 'auto' as const,
    columnWidthRatio: 0.5,
    xAxis: { label: { autoHide: true, autoRotate: false } },
    yAxis: { nice: true },
    tooltip: { showMarkers: false },
  }

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8}>
          <Card>
            <Statistic title="Total Users" value={total} />
          </Card>
        </Col>
      </Row>

      <Divider />

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Users by Status">
            {/* @ts-ignore */}
            <Column data={statusCounts} xField="status" yField="count" {...columnCommon} />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Users by Role">
            {/* @ts-ignore */}
            <Column data={roleCounts} xField="role" yField="count" {...columnCommon} />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
export default Dashboard

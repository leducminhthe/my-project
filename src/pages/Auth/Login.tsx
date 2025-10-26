import React, { useState } from 'react'
import { Card, Form, Input, Button, Typography, App } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import { login } from '../../services/authService'

const { Title, Text } = Typography

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation() as any
  const from = location.state?.from?.pathname || '/dashboard'
  const { message } = App.useApp()     // ✅ lấy message từ context

  const onFinish = async (values: { username: string; password: string }) => {
    setLoading(true)
    try {
      const ok = login(values)
      if (ok) {
        message.success('Đăng nhập thành công')
        navigate(from, { replace: true })
      } else {
        message.error('Tài khoản hoặc mật khẩu không đúng')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 16, background: '#f5f5f5' }}>
      <Card style={{ width: 380 }}>
        <Title level={4} style={{ marginBottom: 8 }}>Đăng nhập</Title>
        <Text type="secondary">Demo: <b>admin / admin123</b></Text>
        <Form layout="vertical" onFinish={onFinish} style={{ marginTop: 16 }}>
          <Form.Item name="username" label="Username" rules={[{ required: true }]}>
            <Input placeholder="admin" />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true }]}>
            <Input.Password placeholder="admin123" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>Login</Button>
        </Form>
      </Card>
    </div>
  )
}
export default Login

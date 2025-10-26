import React, { useMemo, useState } from 'react'
import { Layout, Menu, Button, Drawer, Grid, Breadcrumb, theme } from 'antd'
import {
  MenuFoldOutlined, MenuUnfoldOutlined,
  UserOutlined, HomeOutlined, LogoutOutlined, BulbOutlined,
  ScheduleOutlined
} from '@ant-design/icons'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { isAuthenticated, logout } from '../services/authService'
import { useTheme } from '../theme/ThemeProvider'

const { Header, Sider, Content } = Layout
const { useBreakpoint } = Grid

const AppLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const screens = useBreakpoint()
  const isMobile = !screens.lg

  const { isDark, toggle } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  // ---- Antd theme tokens (để header theo mode) ----
  const { token } = theme.useToken()
  const headerStyle: React.CSSProperties = {
    background: token.colorBgContainer,
    color: token.colorText,
    padding: '0 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderBottom: `1px solid ${token.colorBorderSecondary}`,
  }

  const selectedKey =
    location.pathname.startsWith('/users') ? 'users' : 'dashboard'

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  // ---- Menu ----
  const menuTheme: 'dark' | 'light' = isDark ? 'dark' : (isMobile ? 'light' : 'dark')
  const MenuContent = (
    <Menu
      theme={menuTheme}
      mode="inline"
      selectedKeys={[selectedKey]}
      items={[
        { key: 'dashboard', icon: <HomeOutlined />, label: <Link to="/dashboard" onClick={() => setDrawerOpen(false)}>Dashboard</Link> },
        { key: 'schedule', icon: <ScheduleOutlined />, label: <Link to="/schedule" onClick={() => setDrawerOpen(false)}>Schedule</Link> },
        { key: 'users', icon: <UserOutlined />, label: <Link to="/users" onClick={() => setDrawerOpen(false)}>Users</Link> },
      ]}
    />
  )

  // ---- Breadcrumb ----
  const breadcrumbItems = useMemo(() => {
    // đơn giản theo path 2 cấp
    const path = location.pathname.replace(/^\/+/, '')
    const segs = path.split('/').filter(Boolean)
    const mapLabel: Record<string, string> = {
      dashboard: 'Dashboard',
      users: 'Users',
      login: 'Login',
    }
    const paths: string[] = []
    return [
      { title: <Link to="/dashboard">Home</Link> }, // luôn có Home
      ...segs.map((seg, idx) => {
        paths.push(segs.slice(0, idx + 1).join('/'))
        const url = `/${paths[idx]}`
        const isLast = idx === segs.length - 1
        const title = mapLabel[seg] ?? seg
        return {
          title: isLast ? <span>{title}</span> : <Link to={url}>{title}</Link>,
        }
      }),
    ]
  }, [location.pathname])

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Desktop Sider */}
      {!isMobile && (
        <Sider collapsible collapsed={collapsed} trigger={null} width={240} collapsedWidth={72}>
          <div style={{ height: 56, display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px', color: '#fff', fontWeight: 600 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: '#1677ff' }} />
            {!collapsed && <div>Admin Basic</div>}
          </div>
          {MenuContent}
        </Sider>
      )}

      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          title="Admin Basic"
          placement="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          styles={{ body: { padding: 0 } }}
        >
          {MenuContent}
        </Drawer>
      )}

      <Layout>
        <Header style={headerStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            {/* Toggle menu */}
            <Button
              type="text"
              icon={
                isMobile
                  ? (drawerOpen ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />)
                  : (collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />)
              }
              onClick={() => (isMobile ? setDrawerOpen(v => !v) : setCollapsed(v => !v))}
            />
            {/* Breadcrumb */}
            <Breadcrumb
              items={breadcrumbItems}
              style={{ color: token.colorTextSecondary }}
            />
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <Button onClick={toggle} icon={<BulbOutlined />}>
              {isDark ? 'Light' : 'Dark'}
            </Button>
            {isAuthenticated() ? (
              <Button icon={<LogoutOutlined />} onClick={handleLogout}>Logout</Button>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </div>
        </Header>

        <Content style={{ margin: isMobile ? 12 : 16 }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}

export default AppLayout

import styled from 'styled-components'
import { FiBell, FiSearch, FiUser } from 'react-icons/fi'

const Container = styled.header`
  position: fixed;
  top: 0;
  width: 100%;
  height: 72px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(14,14,14,0.95);
  backdrop-filter: blur(10px);
  z-index: 999;
`

const Title = styled.h1`
  color: #8eff71;
  font-size: 28px;
  font-weight: 900;
  font-style: italic;
`

export function Header() {
  return (
    <Container>
      <FiSearch color="#8eff71" size={22} />
      <Title>ARENA VÁRZEA</Title>

      <div style={{ display: 'flex', gap: 16 }}>
        <FiUser color="#8eff71" size={22} />
        <FiBell color="#8eff71" size={22} />
      </div>
    </Container>
  )
}

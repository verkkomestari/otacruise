import { Link } from 'react-router-dom'
import styled from 'styled-components'

const NotFoundSection = styled.main`
  min-height: calc(100vh - 5rem);
  display: grid;
  place-items: center;
  padding: clamp(2rem, 6vw, 5rem) 1.5rem;
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
`

const NotFoundContent = styled.div`
  width: min(100%, 42rem);
`

const ErrorCode = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.egg};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(5rem, 20vw, 10rem);
  line-height: 1;
`

const Title = styled.h1`
  margin: 1rem 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.75rem, 5vw, 2.75rem);
`

const Message = styled.p`
  margin: 0 auto 2rem;
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  line-height: 1.6;
`

const HomeLink = styled(Link)`
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: 2px solid ${({ theme }) => theme.colors.egg};
  border-radius: ${({ theme }) => theme.radii.button};
  color: ${({ theme }) => theme.colors.darkBlue};
  background: ${({ theme }) => theme.colors.egg};
  font-weight: 700;
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.egg};
    background: transparent;
  }
`

function NotFound() {
  return (
    <NotFoundSection>
      <NotFoundContent>
        <ErrorCode>404</ErrorCode>
        <Title>Lost at sea?</Title>
        <Message>
          We couldn’t find the page you’re looking for. It may have moved or
          the address may be incorrect.
        </Message>
        <HomeLink to='/'>Back to home</HomeLink>
      </NotFoundContent>
    </NotFoundSection>
  )
}

export default NotFound

import NavigationBar from './components/NavBar';
import Home from './components/Home';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import Info from './components/Info';
import Tickets from './components/Tickets';
import PrivacyPolicy from './components/PrivacyPolicy';
import Recruitment from './components/Recruitment';
import NotFound from './components/NotFound';
import Footer from './components/Footer';
import ScrollToTop from './helpers/ScrollToTop';
import styled, { createGlobalStyle, ThemeProvider } from 'styled-components';
import { theme } from './theme';
import CONSTS from './consts';

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
  }

  body {
    margin: 0;
    overflow-x: hidden;
    font-family: ${({ theme }) => theme.fonts.body};
    font-weight: 400;
    background-color: ${({ theme }) => theme.colors.lightBlue};
  }
`;

const AppContainer = styled.div<{ $route: string }>`
  min-height: 100vh;
  background-color: ${({ $route, theme }) => {
    if ($route.startsWith('/info')) return theme.colors.blue;
    if ($route === '/tickets') return theme.colors.egg;
    if ($route === '/privacy-notice') return theme.colors.blue;
    if ($route === '/recruitment') return theme.colors.blue;
    return theme.colors.lightBlue;
  }};
`;

const NavigationOffset = styled.div`
  height: 5rem;
`;

function RoutedApp() {
  const { pathname } = useLocation();

  return (
    <AppContainer id='top' $route={pathname}>
      <GlobalStyle />
      <NavigationBar />
      <NavigationOffset />
      <ScrollToTop>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/info/:id' element={<Info />} />
          <Route path='/tickets' element={<Tickets />} />
          <Route path='/privacy-notice' element={<PrivacyPolicy />} />
          <Route
            path='/stop'
            element={
              CONSTS.RECRUITMENT_ENABLED ? (
                <Navigate to='/recruitment' replace />
              ) : (
                <NotFound />
              )
            }
          />
          <Route path='/recruitment' element={<Recruitment />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </ScrollToTop>
      <Footer />
    </AppContainer>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <RoutedApp />
      </Router>
    </ThemeProvider>
  );
}

export default App;

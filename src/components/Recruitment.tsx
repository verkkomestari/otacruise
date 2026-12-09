import styled from 'styled-components';
import mekeLogo from '../assets/images/meke.svg';
import CONSTS from '../consts';
import { formatDate } from '../helpers/formatDate';

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScUscb3WOKD2ibPzA4MmiRgFpfhzKHQhzWBEvT9at8jgaTkRw/viewform?embedded=true';
const FORM_LINK =
  'https://docs.google.com/forms/d/e/1FAIpQLScUscb3WOKD2ibPzA4MmiRgFpfhzKHQhzWBEvT9at8jgaTkRw/viewform?usp=sharing&ouid=114511201111352371470';

const Page = styled.main`
  min-height: 100vh;
  padding: 2rem 1rem 6rem;
  background: ${({ theme }) => theme.colors.blue};
`;

const Container = styled.section`
  width: min(100%, 900px);
  margin: 2rem auto 0;
  padding: 1.5rem;
  border-radius: ${({ theme }) => theme.radii.panel};
  background: ${({ theme }) => theme.colors.white};

  @media (min-width: 768px) {
    padding: 3rem;
  }
`;

const Content = styled.div`
  width: min(100%, 640px);
  margin: 0 auto;
  text-align: center;
`;

const Logo = styled.img`
  display: block;
  width: min(100%, 35rem);
  height: auto;
  margin: 0 auto 2rem;
`;

const Title = styled.h1`
  margin: 0 0 0.75rem;
  color: ${({ theme }) => theme.colors.darkBlue};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  line-height: 1.2;
`;

const Description = styled.p`
  max-width: 36rem;
  margin: 0 auto 1.5rem;
  line-height: 1.7;
`;

const FormFrame = styled.iframe`
  display: block;
  width: 100%;
  height: 1000px;
  border: 0;
`;

const OpenFormLink = styled.a`
  display: inline-block;
  margin-top: 1rem;
  color: ${({ theme }) => theme.colors.darkBlue};
  font-weight: 700;
  text-underline-offset: 3px;
`;

function Recruitment() {
  return (
    <Page>
      <Container>
        <Content>
          <Logo src={mekeLogo} alt='Otaniemen Merikerho' />
          <Title>Join the crew?</Title>
          <Description>
            Otacruise is organized by an independent organization, Otaniemen
            Merikerho ry. We are now looking for the next batch of sailors to
            take the whole of Otaniemi to Stockholm and back again next year! If
            you want to be there to make that possible, fill the application
            form below! The application is open until{' '}
            {formatDate(CONSTS.RECRUITMENT_DEADLINE_DATE)}.
          </Description>
          <FormFrame
            src={FORM_URL}
            title='Otacruise recruitment form'
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          />
          <OpenFormLink href={FORM_LINK} target='_blank' rel='noreferrer'>
            Open the form in a new tab
          </OpenFormLink>
        </Content>
      </Container>
    </Page>
  );
}

export default Recruitment;

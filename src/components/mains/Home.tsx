import styled from "styled-components";

const StyledMain = styled.main`
    width: 70%;
    min-height: 100vh;
    text-align: center;
    font-size: calc(2px + 1.5vw);
    padding: 2vh 6vw;
    font-family: "Inconsolata", monospace;

    * { margin: 2%; }

    h3 {
        font-family: "Roboto Mono", monospace;
        font-size: calc(5px + 2.5vw);
        text-decoration: underline;
    }

    h4 {
        font-family: "Roboto Mono", monospace;
    }

    @media screen and (max-width: 1000px) {
        width: 100%;
    }

    @media screen and (max-width: 750px) {
        font-size: calc(12px + 2vw);
        padding: 2vh 4vw;

        h3 { font-size: calc(18px + 2.0vw); }
        h4 { font-size: calc(14px + 1.3vw); }
    }
`;

const PhotoFrame = styled.div`
    width: fit-content;
    margin: 0 auto 5vh auto !important;
    padding: 14px;
    border: 4px solid rgb(97, 97, 80);
    border-radius: 18px;
    background-color: rgb(209, 199, 183);
    box-shadow: 0px 10px 10px rgb(56, 38, 51);
`;

const ProfilePhoto = styled.img`
    width: 300px;
    max-width: 100%;
    height: auto;
    display: block;
    border-radius: 12px;
    margin: 0 !important;
`;

const ContactChips = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-top: 1vh;
`;

const ContactChip = styled.span`
    background-color: rgb(240, 230, 215);
    border: 2px solid rgb(97, 97, 80);
    border-radius: 999px;
    padding: 8px 12px;
    font-size: calc(10px + 0.6vw);
    white-space: nowrap;
    
    a {
        color: rgb(56, 38, 51);
        text-decoration: underline;
    }
`;

export default function Home() {
    return(
        <StyledMain>
            <h3>Home</h3>
            <PhotoFrame>
                <ProfilePhoto src="/jobPhoto.jpg" alt="Jaden's photo"/>
            </PhotoFrame>
            <h4>Summary</h4>
            <p>
                Product Manager with experience translating user needs and data into
                shipped features through cross-functional collaboration.
            </p>
            <h4>Contact</h4>
            <ContactChips>
                <ContactChip>Cupertino, CA</ContactChip>
                <ContactChip>Phone: (408)901-9187</ContactChip>
                <ContactChip>Email: jkcheong@bu.edu</ContactChip>
                <ContactChip>LinkedIn: <a href="https://www.linkedin.com/in/jadencheong/">linkedin.com/in/jadencheong</a></ContactChip>
            </ContactChips>
            <p>
                Welcome to my online resume. Here you will find information about
                my projects, certifications, education, and experiences.
            </p>
        </StyledMain>
    );
}
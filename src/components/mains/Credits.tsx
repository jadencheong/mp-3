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

    @media screen and (max-width: 1000px) {
        width: 100%;
    }

    @media screen and (max-width: 750px) {
        font-size: calc(12px + 2vw);
        padding: 2vh 4vw;
        h3 { font-size: calc(18px + 2.0vw); }
    }
`;

export default function Credits() {
    return(
        <StyledMain>
            <h3>Credits</h3>
            <p>Professor Davoodi for providing the project specifications and
                       requirements, as well as guidance and support throughout the project.</p>
            <br />
            <p>Online resources.</p>
        </StyledMain>
    );
}
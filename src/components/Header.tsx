import styled from "styled-components";

const StyledHeader = styled.header`
    text-align: center;
    background-color: rgb(186, 168, 152);
    color: rgb(0, 0, 0);
    padding: 2vh 2vw;
    
    h1 {
        font-family: "Roboto Mono", monospace;
        margin-bottom: 0.5vh;
    }
    
    p {
        font-family: "Inconsolata", monospace;
    }
`;

export default function Header(){
    return(
        <StyledHeader>
            <h1>Jaden's Resume</h1>
            <p>Online website showcasing Jaden's career objectives and goals</p>
        </StyledHeader>
    );
}
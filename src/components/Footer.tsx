import { Link } from "react-router";
import styled from "styled-components";

const StyledFooter = styled.footer`
    background-color: rgb(190, 173, 157);
    color: rgb(0, 0, 0);
    text-align: left;
    font-family: "Inconsolata", monospace;
    
    p {
        margin: 0;
    }
    
    a {
        color: rgb(56, 38, 51);
        text-decoration: underline;
    }
`;

export default function Footer() {
    return (
        <StyledFooter>
            <p>All Rights Reserved by Jaden Cheong <Link to="/credits/credits.html">Credits</Link> ©</p>
        </StyledFooter>
    );
}
import { Link } from "react-router";
import styled from"styled-components";

const StyledNav = styled.nav`
    width: 30%;
    background-color: rgb(97, 97, 80);
    
    @media screen and (max-width: 750px) {
        width: 100%;
    }
`;

const StyledList = styled.ul`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 0;
    list-style: none;
    
    @media screen and (max-width: 750px) {
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: space-around;
    }
`;

const StyledListItem = styled.li`
    width: 80%;
    margin: 5% auto;
    padding: 1%;
    border: 3px solid rgb(240, 230, 215);
    text-align: center;
    
    @media screen and (max-width: 750px) {
        width: auto;
        margin: 1% 2%;
    }
`;

const StyledLink = styled(Link)`
    color: rgb(243, 244, 231);
    font-size: calc(2px + 1.2vw);
    text-decoration: none;
    font-family: "Inconsolata", monospace;
    
    @media screen and (max-width: 750px) {
        font-size: calc(1px + 2vw);
    }
`;

export default function Nav(){
    return (
        <StyledNav>
            <StyledList>
                <StyledListItem><StyledLink to="/">Home</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/skills/skills.html">Skills</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/projects/projects.html">Projects</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/leadership/leadership.html">Leadership</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/education/education.html">Education</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/experiences/experiences.html">Experiences</StyledLink></StyledListItem>
            </StyledList>
        </StyledNav>
    );
}
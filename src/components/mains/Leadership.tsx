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

    h4 { font-family: "Roboto Mono", monospace; }
    h5 { font-family: "Roboto Mono", monospace; }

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

const LeadershipBlock = styled.div`
    margin-bottom: 4vh;
`;

const LeadershipDate = styled.p`
    font-style: italic;
    font-size: calc(2px + 0.9vw);
    margin-top: 0.5vh;
    margin-bottom: 0.5vh;

    @media screen and (max-width: 750px) {
        font-size: calc(11px + 0.9vw);
    }
`;

const OrgDesc = styled.p`
    font-size: calc(2px + 1.0vw);
    margin-top: 0.5vh;
    margin-bottom: 0.5vh;

    @media screen and (max-width: 750px) {
        font-size: calc(11px + 0.9vw);
    }
`;

const LeadershipList = styled.ul`
    font-size: calc(2px + 1.0vw);
    list-style-position: inside;
    display: inline-block;
    text-align: left;
    padding-left: 0;
    margin-top: 0.2vh;

    @media screen and (max-width: 750px) {
        font-size: calc(11px + 0.9vw);
    }
`;

export default function Leadership() {
    return (
        <StyledMain>
            <h3>Leadership</h3>
            <LeadershipBlock>
                <h4>Student Consultant</h4>
                <h5>Boston University Consulting Group, Boston University</h5>
                <LeadershipDate>Sept 2023 – Jan 2025</LeadershipDate>
                <OrgDesc>Pro-bono student organization addressing real business problems for real companies</OrgDesc>
                <LeadershipList>
                    <li>Led a 4-person team to deliver customer journey analysis and UX strategy for $125M ARR client,
                        identifying unmet user needs to project 20% increase in conversion and 50% in engagement;
                        presented findings to CEO.
                    </li>
                </LeadershipList>
            </LeadershipBlock>

            <LeadershipBlock>
                <h4>Engagement Manager, Head of Client Communications</h4>
                <h5>Guerrilla Marketing Society, Boston University</h5>
                <LeadershipDate>Sept 2023 – Jan 2025</LeadershipDate>
                <OrgDesc>Pro-bono student organization addressing real marketing problems for real companies</OrgDesc>
                <LeadershipList>
                    <li>Managed 10-person team on 15-week client engagement with WBUR (Boston's NPR affiliate); sourced
                        clients (e.g., Faneuil Hall) and trained 70+ members on structured frameworks and deliverable
                        standards.
                    </li>
                    <li>Led weekly organization-wide lectures on marketing best practices and industry trends for 80+
                        members.
                    </li>
                    <li>Established and maintained positive relations with 10+ client organizations on weekly basis,
                        leading to positive reviews and request for repeat services.
                    </li>
                </LeadershipList>
            </LeadershipBlock>

            <LeadershipBlock>
                <h4>Product Manager</h4>
                <h5>#include, University of California, Davis</h5>
                <LeadershipDate>Sep 2022 – Jun 2023</LeadershipDate>
                <OrgDesc>Student-led organization focused on building and launching products for local
                    businesses</OrgDesc>
                <LeadershipList>
                    <li>Directed end-to-end development of desktop website for local florist; led user-research, defined
                        MVP, led product iterations, built personas, and launched products to stakeholders, leading to
                        35% boost in platform retention.
                    </li>
                </LeadershipList>
            </LeadershipBlock>

        </StyledMain>
    );
}
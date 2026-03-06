import styled from "styled-components";

const StyledMain = styled.main`
    width: 70%;
    min-height: 100vh;
    text-align: center;
    font-size: calc(2px + 1.5vw);
    padding: 2vh 1vw;
    font-family: "Inconsolata", monospace;

    * { margin: 2%; }

    h3 {
        font-family: "Roboto Mono", monospace;
        font-size: calc(5px + 2.5vw);
        text-decoration: underline;
    }

    h4 {
        font-family: "Roboto Mono", monospace;
        margin-bottom: 1vh !important;
        margin-top: 0 !important;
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

const SkillsGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2vw;
    margin-top: 2vh;
    width: 100%;
`;

const SkillsCard = styled.div`
    width: 40%;
    max-width: 520px;
    min-width: 300px;
    background-color: rgb(209, 199, 183);
    border: 3px solid rgb(97, 97, 80);
    border-radius: 14px;
    padding: 2%;
    box-sizing: border-box;
    margin: 1% !important;

    @media screen and (max-width: 750px) {
        width: 90%;
        min-width: unset;
    }
`;

const SkillsChips = styled.ul`
    list-style-type: none;
    padding: 0;
    margin: 0 !important;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
`;

const Chip = styled.li`
    background-color: rgb(240, 230, 215);
    border: 2px solid rgb(97, 97, 80);
    border-radius: 999px;
    padding: 8px 12px;
    font-size: calc(10px + 0.6vw);
    white-space: nowrap;
    margin: 0 !important;
`;

export default function Skills() {
    return (
        <StyledMain>
            <h3>Skills</h3>
            <SkillsGrid>
                <SkillsCard>
                    <h4>Product & Strategy</h4>
                    <SkillsChips>
                        <Chip>Product Management</Chip>
                        <Chip>Market Research</Chip>
                        <Chip>Competitive Analysis</Chip>
                        <Chip>Data-Driven Decision Making</Chip>
                        <Chip>Roadmap Planning</Chip>
                        <Chip>Stakeholder Management</Chip>
                    </SkillsChips>
                </SkillsCard>

                <SkillsCard>
                    <h4>Data & Analysis</h4>
                    <SkillsChips>
                        <Chip>Data Storytelling</Chip>
                        <Chip>Metric Definition and Tracking</Chip>
                        <Chip>SQL</Chip>
                        <Chip>Python</Chip>
                        <Chip>A/B Testing</Chip>
                        <Chip>Excel</Chip>
                        <Chip>Tableau</Chip>
                    </SkillsChips>
                </SkillsCard>

                <SkillsCard>
                    <h4>Design</h4>
                    <SkillsChips>
                        <Chip>Figma</Chip>
                        <Chip>UX Research</Chip>
                        <Chip>Wireframing</Chip>
                        <Chip>Prototyping</Chip>
                        <Chip>Adobe Photoshop, Illustrator</Chip>
                        <Chip>Graphic Design</Chip>
                    </SkillsChips>
                </SkillsCard>

                <SkillsCard>
                    <h4>Software and Prototyping</h4>
                    <SkillsChips>
                        <Chip>HTML</Chip>
                        <Chip>JavaScript</Chip>
                        <Chip>CSS</Chip>
                        <Chip>AI Prototyping (Lovable AI, v0)</Chip>
                    </SkillsChips>
                </SkillsCard>

            </SkillsGrid>
        </StyledMain>
    );
}
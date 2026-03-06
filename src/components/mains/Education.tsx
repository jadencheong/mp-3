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
        font-size: calc(12px + 1.3vw);
        margin-bottom: 1vh;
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

const EducationBlock = styled.div`
    margin-top: 3vh;
    margin-bottom: 3vh;
`;

const EduLine = styled.p`
    font-size: calc(9px + 0.9vw);
    opacity: 0.9;
    margin-bottom: 1vh;

    @media screen and (max-width: 750px) {
        font-size: calc(11px + 0.9vw);
    }
`;

const ChipList = styled.ul`
    list-style: none;
    padding-left: 0;
    margin: 1.5vh auto 0 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    padding-top: 0.8vh;
`;

const Chip = styled.li`
    border: 2px solid rgb(97, 97, 80);
    background-color: rgb(240, 230, 215);
    border-radius: 999px;
    padding: 6px 12px;
    font-size: calc(10px + 0.6vw);
    white-space: nowrap;
`;

export default function Education() {
    return (
        <StyledMain>
            <h3>Education</h3>

            <EducationBlock>
                <h4>Boston University</h4>
                <EduLine>B.A in Economics and Computer Science (Minor: Business Administration)</EduLine>
                <EduLine>Expected Graduation: May 2026</EduLine>
                <ChipList>
                    <Chip>GPA: 3.7</Chip>
                    <Chip>Dean's List Student</Chip>
                </ChipList>
            </EducationBlock>

            <EducationBlock>
                <h4>University of California, Davis</h4>
                <EduLine>Pursued B.A in: Design, Economics, and Computer Science</EduLine>
                <EduLine>Attended: 2022 – 2023</EduLine>
                <ChipList>
                    <Chip>GPA: 3.9</Chip>
                    <Chip>Dean's List Student</Chip>
                </ChipList>
            </EducationBlock>

            <EducationBlock>
                <h4>Cupertino High School</h4>
                <EduLine>Attended: 2018 – 2022</EduLine>
                <ChipList>
                    <Chip>GPA: 3.9</Chip>
                    <Chip>Dean's List Student</Chip>
                </ChipList>
            </EducationBlock>
        </StyledMain>
    );
}
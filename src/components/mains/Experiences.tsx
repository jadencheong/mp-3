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
        margin-bottom: 0.5vh;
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

const Job = styled.div`
    margin-bottom: 4vh;
`;

const JobDate = styled.p`
    font-style: italic;
    font-size: calc(2px + 0.9vw);
    margin-top: 0.5vh;
    margin-bottom: 1vh;

    @media screen and (max-width: 750px) {
        font-size: calc(11px + 0.9vw);
    }
`;

const JobList = styled.ul`
    font-size: calc(2px + 1.1vw);
    list-style-position: inside;
    display: inline-block;
    text-align: left;
    padding-left: 0;

    @media screen and (max-width: 750px) {
        font-size: calc(11px + 0.9vw);
    }
`;

export default function Experiences() {
    return (
        <StyledMain>
            <h3>Experiences</h3>
            <Job>
                <h4>Product Management Intern | Udemy</h4>
                <JobDate>Jun 2025 – Present | San Francisco, CA</JobDate>
                <JobList>
                    <li>Scoped ad-supported subscription tier and upsell opportunity (~$2M ARR annually), aligning cross-functional teams on user flows, value communication, and stakeholder buy-in.</li>
                    <li>Identified friction points in subscription funnel (185M monthly visits), prioritizing quick wins with projected 11% lift to GMV; shipped features now in production and scoped features for 2026 roadmap.</li>
                    <li>Scoped AI-led platform update, vibe coded and designed tutor flows/screens in Lovable & Figma Make to convey intent, with concepts reviewed by product leadership and considered for Udemy's 2026 roadmap.</li>
                </JobList>
            </Job>
            <Job>
                <h4>Product Management Intern | ScribeUp</h4>
                <JobDate>Jan 2025 – Apr 2025 | Santa Monica, CA</JobDate>
                <JobList>
                    <li>Prioritized backlog via RICE, aligning with PM/engineering on 50+ user feedback requests; shipped onboarding updates that improved day-7 retention by 35%.</li>
                    <li>Designed and tested 3+ cancellation flows, leading to 20% churn reduction at launch and adoption as the company's default user flow.</li>
                </JobList>
            </Job>
            <Job>
                <h4>Investment Analyst (Part-time) | Mucker Capital</h4>
                <JobDate>Jan 2025 – Apr 2025 | Santa Monica, CA</JobDate>
                <JobList>
                    <li>Refined investment theses on 50+ SaaS and AI startups by iterating on product-market fit, retention, and GTM strategies; uncovered gaps informing 3 partner memos that shaped investment theses for emerging AI industries.</li>
                    <li>QA-tested 10+ agentic/AI tools and flagged usability gaps across portfolio SaaS products, shaping v1 builds and leading partners to red-light investment opportunities in emerging AI markets.</li>
                </JobList>
            </Job>
            <Job>
                <h4>Deals, Economics &amp; Policy Intern | PwC</h4>
                <JobDate>May 2024 – Aug 2024 | Kuala Lumpur, Malaysia</JobDate>
                <JobList>
                    <li>Led macroeconomic analysis for Malaysia-Singapore Special Economic Zone; recommendations supported policy planning projected to attract $28B in investments, create 100K jobs, and improve regional connectivity by 2030.</li>
                    <li>Developed policy recommendations for 5-year spatial planning strategy through data analysis and competitiveness benchmarking, guiding government investment priorities across geographies in collaboration with sector experts.</li>
                </JobList>
            </Job>
        </StyledMain>
    );
}
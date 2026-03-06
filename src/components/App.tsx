import {createBrowserRouter, Route, RouterProvider, Routes} from "react-router";
import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";
import Home from "./mains/Home";
import Skills from "./mains/Skills";
import Projects from "./mains/Projects";
import Leadership from "./mains/Leadership";
import Education from "./mains/Education";
import Experiences from "./mains/Experiences"
import Credits from "./mains/Credits";
import styled from "styled-components";

const StyledWrapper = styled.div`
    width: 95vw;
    margin: 0 auto;
    background-color: rgb(240, 230, 215);
`;

const StyledContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;

    @media screen and (max-width: 750px) {
        flex-direction: column;
    }
`;

function Root(){
    return(
        <StyledWrapper>
            <Header />
            <StyledContainer>
                <Nav/>
                <Routes>
                    <Route path={'/'} element={<Home/>} />
                    <Route path={'/skills/skills.html'} element={<Skills/>} />
                    <Route path={'/projects/projects.html'} element={<Projects/>} />
                    <Route path={'/leadership/leadership.html'} element={<Leadership/>} />
                    <Route path={'/education/education.html'} element={<Education/>} />
                    <Route path={'/experiences/experiences.html'} element={<Experiences/>} />
                    <Route path={'/credits/credits.html'} element={<Credits/>} />
                </Routes>
            </StyledContainer>
            <Footer/>
        </StyledWrapper>
    );
}

const router=createBrowserRouter(
    [{path:"*",Component: Root}]
)

export default function App() {

    return (
        <>
            <RouterProvider router={router}/>
        </>
    )
}
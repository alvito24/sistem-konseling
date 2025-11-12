import Home from './pages/Home';
import ForumDiskusi from './pages/ForumDiskusi';
import DetailDiskusi from './pages/DetailDiskusi';
import Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "ForumDiskusi": ForumDiskusi,
    "DetailDiskusi": DetailDiskusi,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: Layout,
};
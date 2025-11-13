import Home from './pages/Home';
import ForumDiskusi from './pages/ForumDiskusi';
import DetailDiskusi from './pages/DetailDiskusi';
import Dashboard from './pages/Dashboard';
import BrowserMateri from './pages/BrowserMateri';
import DetailMateri from './pages/DetailMateri';
import Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "ForumDiskusi": ForumDiskusi,
    "DetailDiskusi": DetailDiskusi,
    "Dashboard": Dashboard,
    "BrowserMateri": BrowserMateri,
    "DetailMateri": DetailMateri,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: Layout,
};
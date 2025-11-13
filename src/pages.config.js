import Home from './pages/Home';
import ForumDiskusi from './pages/ForumDiskusi';
import DetailDiskusi from './pages/DetailDiskusi';
import Dashboard from './pages/Dashboard';
import BrowserMateri from './pages/BrowserMateri';
import DetailMateri from './pages/DetailMateri';
import DataSiswa from './pages/DataSiswa';
import DataGuru from './pages/DataGuru';
import JadwalKonseling from './pages/JadwalKonseling';
import BookingKonseling from './pages/BookingKonseling';
import JurnalHarian from './pages/JurnalHarian';
import ReviewJurnal from './pages/ReviewJurnal';
import BankMateri from './pages/BankMateri';
import KelolaDiskusi from './pages/KelolaDiskusi';
import KelolaUser from './pages/KelolaUser';
import Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "ForumDiskusi": ForumDiskusi,
    "DetailDiskusi": DetailDiskusi,
    "Dashboard": Dashboard,
    "BrowserMateri": BrowserMateri,
    "DetailMateri": DetailMateri,
    "DataSiswa": DataSiswa,
    "DataGuru": DataGuru,
    "JadwalKonseling": JadwalKonseling,
    "BookingKonseling": BookingKonseling,
    "JurnalHarian": JurnalHarian,
    "ReviewJurnal": ReviewJurnal,
    "BankMateri": BankMateri,
    "KelolaDiskusi": KelolaDiskusi,
    "KelolaUser": KelolaUser,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: Layout,
};
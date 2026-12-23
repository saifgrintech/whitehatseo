import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './Components/ProtectedRoute';
import ContactUs from './Components/ContactUs';
import RegisterForm from './Components/RegisterForm';
import AddAbout from './Dashboard/DashPages/About/AddAbout';
import AllAboutUs from './Dashboard/DashPages/About/AllAboutUs';
import EditAbout from './Dashboard/DashPages/About/EditAbout';
import AddBlog from './Dashboard/DashPages/Blogs/AddBlog';
import AllBlogs from './Dashboard/DashPages/Blogs/AllBlogs';
import EditBlog from './Dashboard/DashPages/Blogs/Editblog';
import AddWork from './Dashboard/DashPages/OurWorks/AddWork';
import AllWorks from './Dashboard/DashPages/OurWorks/AllWorks';
import EditWork from './Dashboard/DashPages/OurWorks/EditWork';
import AddProduct from './Dashboard/DashPages/Products/AddProduct';
import AddService from './Dashboard/DashPages/Services/AddService';
import AllServices from './Dashboard/DashPages/Services/AllServices';
import EditService from './Dashboard/DashPages/Services/EditService';
import AddTeam from './Dashboard/DashPages/Team/AddTeam';
import AllTeam from './Dashboard/DashPages/Team/AllTeam';
import EditTeam from './Dashboard/DashPages/Team/EditTeam';
import NewDashboard from './Dashboard/NewDashboard';
import Homepage from './Pages/Homepage/Homepage';
import Aboutpage from './Pages/About/Aboutpage';
import Contactpage from './Pages/Contact/Contactpage';
import Blogpage from './Pages/Blogs/Blogpage';
import Servicespage from './Pages/Servicespage/Servicespage';
import Login from './Pages/User/Login';
import Signup from './Pages/User/Signup';
import Forgotpassword from './Pages/User/Forgotpassword';
import Shopsection from './Pages/Shop/Shopsection';
import AllProducts from './Dashboard/DashPages/Products/AllProducts';
import EditProduct from './Dashboard/DashPages/Products/EditProduct';
import AllTestimonial from './Dashboard/DashPages/Testimonials/AllTestimonial';
import EditTest from './Dashboard/DashPages/Testimonials/EditTest';
import AddTest from './Dashboard/DashPages/Testimonials/AddTest';
import AllUsers from './Dashboard/DashPages/Users/AllUsers';
import Profile from './Dashboard/DashPages/Users/Profile';

import { useAuth } from './store/auth';
import useIdleTimer from './Components/IdleTimer';
import AddPlan from './Dashboard/DashPages/Plans/AddPlan';
import EditPlan from './Dashboard/DashPages/Plans/Editplan';
import AllPlans from './Dashboard/DashPages/Plans/AllPlans';
import StripeSuccess from './Components/StripeSuccess';
import StripeFailed from './Components/StripeFailed';
import Faq from './Pages/Faqs/Faq';
import Policy from './Pages/Policy/Policy';
import TermsAndConditions from './Pages/Policy/TermsAndConditions';
import ScrollToTop from './Components/ScrollToTop';
import SingleBlog from './Pages/Blogs/SingleBlog';
import AddSingleBlog from './Dashboard/DashPages/SingleBlog/AddSingleBlog';
import SingleBlogList from './Dashboard/DashPages/SingleBlog/SingleBlogList';
import EditSingleBlog from './Dashboard/DashPages/SingleBlog/EditSingleBlog';
import StartFromTop from './Components/StartFromTop';
import ServiceSingle from './Pages/Servicespage/ServiceSingle';
import AddSingleService from './Dashboard/DashPages/SingleServices/AddSingleService';
import SingleServiceList from './Dashboard/DashPages/SingleServices/SingleServiceList';
import EditSingleService from './Dashboard/DashPages/SingleServices/EditSingleService';
import AllFaqs from './Dashboard/DashPages/Faqs/Allfaqs';
import AddFaq from './Dashboard/DashPages/Faqs/AddFaq';
import EditFaq from './Dashboard/DashPages/Faqs/EditFaq';
import AllContacts from './Dashboard/DashPages/Contact/AllContacts';
import WhatsappIcon from './Components/WhatsappIcon';
import ThankYou from './Pages/ThankYou/ThankYou';
import PageNotFound from './Pages/404/PageNotFound';
import SEOportfolio from './Pages/Portfolio/SEOportfolio';
import SEOPlan from './Pages/Plans/SEOPlan';
import PPCPlan from './Pages/Plans/PPCPlan';
import DigitalMarketingPlan from './Pages/Plans/DigitalMarketingPlan';
import LinkBuildingPlan from './Pages/Plans/LinkBuildingPlan';
import Sitemap from './Pages/Sitemap/Sitemap';
import LocalSEO from './Pages/Plans/LocalSeoPlan';
import OurPlans from './Pages/Plans/OurPlans';
import SEOSingle from './Pages/ServiceSinglePages/SEOSingle';
import LocalSeoSingle from './Pages/ServiceSinglePages/LocalSeoSingle';
import LocalSeoPlan from './Pages/Plans/LocalSeoPlan';
import SMMSingle from './Pages/ServiceSinglePages/SMMSingle';
import PPCSingle from './Pages/ServiceSinglePages/PPCSingle';
import DigitalMarketingSingle from './Pages/ServiceSinglePages/DigitalMarketingSingle';
import GTMSingle from './Pages/ServiceSinglePages/GTMSingle';
import GA4Single from './Pages/ServiceSinglePages/GA4Single';
import GMBSingle from './Pages/ServiceSinglePages/GMBSingle';
import EmailMarketingSingle from './Pages/ServiceSinglePages/EmailMarketingSingle';
import BrandingSingle from './Pages/ServiceSinglePages/BrandingSingle';
import MarketingResearchSingle from './Pages/ServiceSinglePages/MarketingResearchSingle';
import SocialMediaSingle from './Pages/ServiceSinglePages/SMOSingle';
import SMOSingle from './Pages/ServiceSinglePages/SMOSingle';
import OffPageSeoSingle from './Pages/ServiceSinglePages/OffPageSeoSingle';
import TechnicalSeoSingle from './Pages/ServiceSinglePages/TechnicalSeoSingle';
import SEOAuditSingle from './Pages/ServiceSinglePages/SEOAuditSingle';
import KeywordResearchSingle from './Pages/ServiceSinglePages/KeywordResearchSingle';
import ContentMarketingSingle from './Pages/ServiceSinglePages/ContentMarketingSingle';
import LinkBuildingSingle from './Pages/ServiceSinglePages/LinkBuildingSingle';

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import OurLocations from './Pages/OurLocations/OurLocations';
import AustraliaLocations from './Pages/OurLocations/AustraliaLocations';
import NycSeo from './Pages/OurLocations/NycSeo';
import SeattleSeo from './Pages/OurLocations/SeattleSeo';
import LasVegasSeo from './Pages/OurLocations/LasVegasSeo';
import MiamiSeo from './Pages/OurLocations/MiamiSeo';
import DallasSeo from './Pages/OurLocations/DallasSeo';
import ChicagoSeo from './Pages/OurLocations/ChicagoSeo';
import SydneySeo from './Pages/OurLocations/SydneySeo';
import MelbourneSeo from './Pages/OurLocations/MelbourneSeo';
import BrisbaneSeo from './Pages/OurLocations/BrisbaneSeo';
import PerthSeo from './Pages/OurLocations/PerthSeo';
import AdelaideSeo from './Pages/OurLocations/AdelaideSeo';
import ParisSeo from './Pages/OurLocations/ParisSeo';
import LyonSeo from './Pages/OurLocations/LyonSeo';
import MarseilleSeo from './Pages/OurLocations/MarseilleSeo';
import ToulouseSeo from './Pages/OurLocations/ToulouseSeo';
import NiceSeo from './Pages/OurLocations/NiceSeo';
import BordeauxSeo from './Pages/OurLocations/BordeauxSeo';

function App() {

  // const { logout } = useAuth();
  // useIdleTimer( 900000, logout);

  
  return (
  <>
    <StartFromTop />
    <WhatsappIcon />
    <Routes>
    
    <Route path="/" element={<Homepage />} />
    <Route path="/about" element={<Aboutpage />} />
    <Route path="/contact" element={<Contactpage />} />
    <Route path="/blogs" element={<Blogpage />} />
    <Route path="/blog/:slug" element={<SingleBlog />} />
    <Route path="/case-studies" element={<SEOportfolio />} />
    <Route path="/faqs" element={<Faq />} />
    <Route path="/terms-conditions" element={<TermsAndConditions />} />
    <Route path="/privacy-policy" element={<Policy />} />
    <Route path="/services" element={<Servicespage />} />
    {/* <Route path="/services/:slug" element={<ServiceSingle />} /> */}
    <Route path="/login" element={<Login />} />
    {/* <Route path="/signup" element={<Signup />} /> */}
    {/* <Route path="/forgotpassword" element={<Forgotpassword />} /> */}
    {/* <Route path="/shop" element={<Shopsection />} /> */}
    {/* <Route path="/success" element={<StripeSuccess />} /> */}
    {/* <Route path="/cancel" element={<StripeFailed />} /> */}
    <Route path="/thank-you" element={<ThankYou />} />
    <Route path="/packages" element={<OurPlans />} />
    <Route path="/our-locations" element={<OurLocations />} />
    <Route path="/our-locations/australia" element={<AustraliaLocations />} />

    <Route path="/our-locations/new-york" element={<NycSeo />} />
    <Route path="/our-locations/seattle" element={<SeattleSeo />} />
    <Route path="/our-locations/las-vegas" element={<LasVegasSeo />} />
    <Route path="/our-locations/miami" element={<MiamiSeo />} />
    <Route path="/our-locations/dallas" element={<DallasSeo />} />
    <Route path="/our-locations/chicago" element={<ChicagoSeo />} />

    <Route path="/our-locations/sydney" element={<SydneySeo />} />
    <Route path="/our-locations/melbourne" element={<MelbourneSeo />} />
    <Route path="/our-locations/brisbane" element={<BrisbaneSeo />} />
    <Route path="/our-locations/perth" element={<PerthSeo />} />
    <Route path="/our-locations/adelaide" element={<AdelaideSeo />} />

    <Route path="/our-locations/paris" element={<ParisSeo />} />
    <Route path="/our-locations/lyon" element={<LyonSeo />} />
    <Route path="/our-locations/marseille" element={<MarseilleSeo />} />
    <Route path="/our-locations/toulouse" element={<ToulouseSeo />} />
    <Route path="/our-locations/nice" element={<NiceSeo />} />
    <Route path="/our-locations/bordeaux" element={<BordeauxSeo />} />

    <Route path="*" element={<PageNotFound />} />


    <Route path="/services/search-engine-optimization" element={<SEOSingle />} />
    <Route path="/services/local-seo" element={<LocalSeoSingle />} />
    <Route path="/services/social-media-marketing" element={<SMMSingle />} />
    <Route path="/services/pay-per-click-ppc" element={<PPCSingle />} />
    <Route path="/services/digital-marketing" element={<DigitalMarketingSingle />} />
    <Route path="/services/google-tag-manager-gtm" element={<GTMSingle />} />
    <Route path="/services/google-analytics-4-ga4" element={<GA4Single />} />
    
    <Route path="/services/google-my-business-gmb" element={<GMBSingle />} />
    <Route path="/services/email-marketing" element={<EmailMarketingSingle />} />
    <Route path="/services/branding" element={<BrandingSingle />} />
    <Route path="/services/marketing-research" element={<MarketingResearchSingle />} />
    <Route path="/services/social-media-optimization" element={<SMOSingle />} />
    <Route path="/services/off-page-seo" element={<OffPageSeoSingle />} />
    <Route path="/services/technical-seo" element={<TechnicalSeoSingle />} />
    <Route path="/services/seo-audit" element={<SEOAuditSingle />} />
    <Route path="/services/keyword-research" element={<KeywordResearchSingle />} />
    <Route path="/services/content-marketing" element={<ContentMarketingSingle />} />
    <Route path="/services/link-building" element={<LinkBuildingSingle />} />
    
    
    {/* Protected Dashboard Pages */}
    <Route path="/dashboard" element={<ProtectedRoute element={NewDashboard} />} />
    <Route path="/addblog" element={<ProtectedRoute element={AddBlog} />} />
    <Route path="/editblog/:id" element={<ProtectedRoute element={EditBlog} />} />
    <Route path="/blog-list" element={<ProtectedRoute element={AllBlogs} />} />
    <Route path="/add-singleblog" element={<ProtectedRoute element={AddSingleBlog} />} />
    <Route path="/edit-singleblog/:id" element={<ProtectedRoute element={EditSingleBlog} />} />
    <Route path="/singleblog-list" element={<ProtectedRoute element={SingleBlogList} />} />
    <Route path="/register" element={<ProtectedRoute element={RegisterForm} />} />
    <Route path="/work-list" element={<ProtectedRoute element={AllWorks} />} />
    <Route path="/addwork" element={<ProtectedRoute element={AddWork} />} />
    <Route path="/editwork/:id" element={<ProtectedRoute element={EditWork} />} />
    <Route path="/add-about" element={<ProtectedRoute element={AddAbout} />} />
    <Route path="/edit-about/:id" element={<ProtectedRoute element={EditAbout} />} />
    <Route path="/about-list" element={<ProtectedRoute element={AllAboutUs} />} />
    <Route path="/add-service" element={<ProtectedRoute element={AddService} />} />
    <Route path="/edit-service/:id" element={<ProtectedRoute element={EditService} />} />
    <Route path="/service-list" element={<ProtectedRoute element={AllServices} />} />
    <Route path="/add-single-service" element={<ProtectedRoute element={AddSingleService} />} />
    <Route path="/edit-single-service/:id" element={<ProtectedRoute element={EditSingleService} />} />
    <Route path="/singleService-list" element={<ProtectedRoute element={SingleServiceList} />} />
    <Route path="/team-list" element={<ProtectedRoute element={AllTeam} />} />
    <Route path="/add-team" element={<ProtectedRoute element={AddTeam} />} />
    <Route path="/edit-team/:id" element={<ProtectedRoute element={EditTeam} />} />
    
    {/* <Route path="/products-list" element={<ProtectedRoute element={AllProducts} />} />
    <Route path="/add-product" element={<ProtectedRoute element={AddProduct} />} />
    <Route path="/edit-product/:id" element={<ProtectedRoute element={EditProduct} />} /> */}

    {/* <Route path="/contact-list" element={<ProtectedRoute element={ContactUs} />} /> */}
    <Route path="/testimonial-list" element={<ProtectedRoute element={AllTestimonial} />} />
    <Route path="/add-test" element={<ProtectedRoute element={AddTest} />} />
    <Route path="/edit-test/:id" element={<ProtectedRoute element={EditTest} />} />
    <Route path="/all-users" element={<ProtectedRoute element={AllUsers} />} />
    <Route path="/user-profile" element={<ProtectedRoute element={Profile} />} />
    
    {/* <Route path="/plan-list" element={<ProtectedRoute element={AllPlans} />} />
    <Route path="/add-plan" element={<ProtectedRoute element={AddPlan} />} />
    <Route path="/edit-plan/:id" element={<ProtectedRoute element={EditPlan} />} /> */}


    <Route path="/contact-list" element={<ProtectedRoute element={AllContacts} />} />
    <Route path="/faq-list" element={<ProtectedRoute element={AllFaqs} />} />
    <Route path="/add-faq" element={<ProtectedRoute element={AddFaq} />} />
    <Route path="/edit-faq/:id" element={<ProtectedRoute element={EditFaq} />} />

    {/* <Route path="/search-engine-optimization" element={<SEOPlan />} />
    <Route path="/pay-per-click" element={<PPCPlan />} />
    <Route path="/digital-marketing" element={<DigitalMarketingPlan />} />
    <Route path="/link-building" element={<LinkBuildingPlan />} />
    <Route path="/local-seo" element={<LocalSeoPlan />} /> */}
     
     <Route path="/sitemap" element={<Sitemap />} />

  </Routes>
  <ScrollToTop />
   <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
  </>
  );
}

export default App;

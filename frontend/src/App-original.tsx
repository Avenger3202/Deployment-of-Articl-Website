import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Article from "./pages/Article";
import Learn from "./pages/Learn";
import LearningPath from "./pages/LearningPath";
import Lesson from "./pages/Lesson";
import AITools from "./pages/AITools";
import ToolWinners from "./pages/ToolWinners";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Articles from "./pages/Articles";
import ManageLearningPaths from "./pages/ManageLearningPaths";
import Settings from "./pages/Settings";
import CreatePost from "./pages/CreatePost";
import ManageAITools from "./pages/ManageAITools";
import RatingAdmin from "./pages/RatingAdmin";
import NotFound from "./pages/NotFound";
import { AdminProvider } from "./contexts/AdminContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AdminProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Navigation />
              <Home />
              <Footer />
            </>
          } />
          <Route path="/article/:slug" element={
            <>
              <Navigation />
              <Article />
              <Footer />
            </>
          } />
          
          {/* Learn Routes */}
          <Route path="/learn" element={
            <>
              <Navigation />
              <Learn />
              <Footer />
            </>
          } />
          <Route path="/learn/:slug" element={
            <>
              <Navigation />
              <LearningPath />
              <Footer />
            </>
          } />
          <Route path="/learn/lesson/:slug" element={
            <>
              <Navigation />
              <Lesson />
              <Footer />
            </>
          } />
          
          {/* Public Pages */}
          <Route path="/ai-tools" element={
            <>
              <Navigation />
              <AITools />
              <Footer />
            </>
          } />
          <Route path="/ai-tools/winners" element={
            <>
              <Navigation />
              <ToolWinners />
              <Footer />
            </>
          } />
          <Route path="/about" element={
            <>
              <Navigation />
              <About />
              <Footer />
            </>
          } />
          <Route path="/contact" element={
            <>
              <Navigation />
              <Contact />
              <Footer />
            </>
          } />
          <Route path="/privacy" element={
            <>
              <Navigation />
              <Privacy />
              <Footer />
            </>
          } />
          <Route path="/terms" element={
            <>
              <Navigation />
              <Terms />
              <Footer />
            </>
          } />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/*" element={
            <Routes>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="articles" element={<Articles />} />
              <Route path="ai-tools" element={<ManageAITools />} />
              <Route path="learning-paths" element={<ManageLearningPaths />} />
              <Route path="ratings" element={<RatingAdmin />} />
              <Route path="settings" element={<Settings />} />
              <Route path="create" element={<CreatePost />} />
              <Route path="edit/:id" element={<CreatePost />} />
            </Routes>
          } />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AdminProvider>
  </QueryClientProvider>
);

export default App;

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChoose from "@/components/WhyChoose";
import Events from "@/components/Events";
import Placements from "@/components/Placements";
import Faculty from "@/components/Faculty";
import CampusLife from "@/components/CampusLife";
import Departments from "@/components/Departments";
import Gallery from "@/components/Gallery";
import NoticeBoard from "@/components/NoticeBoard";
import Footer from "@/components/Footer";
import Statistics from "@/components/Statistics";
import Programs from "@/components/Programs";
import { fetchLogo, fetchBanner, fetchEvents, fetchPlacements, fetchFaculty, fetchCampus, fetchDepartments, fetchGallery, fetchNotices } from "@/lib/actions/images";

export default async function Home() {
  // Fetch all images in parallel
  const [logo, banners, events, placements, faculty, campus, departments, gallery, notices] = await Promise.all([
    fetchLogo(),
    fetchBanner(),
    fetchEvents(),
    fetchPlacements(),
    fetchFaculty(),
    fetchCampus(),
    fetchDepartments(),
    fetchGallery(),
    fetchNotices(),
  ]);

  return (
    <>
      <Header logo={logo} />
      <Hero banners={banners} />
      <Statistics />
      <WhyChoose />
      <Programs />
      <Events events={events} />
      <Placements placements={placements} />
      <Faculty faculty={faculty} />
      <CampusLife campus={campus} />
      <Departments departments={departments} />
      <Gallery gallery={gallery} />
      <NoticeBoard notices={notices} />
      <Footer logo={logo} />
    </>
  );
}

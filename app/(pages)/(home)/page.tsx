import Footer from "@/app/_layouts/Footer/Footer";
import Header from "@/app/_layouts/Header/Header";



type Props = {
  params: { slug: string };
};

export default async function Home({ params }: Props) {
  return (
    <>
     <Header/>
          
     <Footer/>
    </>
  );
}

import BusinessForm from "../components/BusinessForm";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-page">
      <div className="home-card">
        <div className="home-content">
          <BusinessForm />
        </div>
      </div>
    </div>
  );
}

export default Home;
import "./Home.css";
import Header from "../../components/Header/Header";
import RestaurantInfo from "../../components/RestaurantInfo/RestaurantInfo";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";

const Home = () => {
  return (
    <div>
      <Header />
      <RestaurantInfo />
      <FoodDisplay />
    </div>
  );
};

export default Home;
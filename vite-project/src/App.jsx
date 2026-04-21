import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const name = "ABDULLAHMUHAMMEDASAF";
  const lastName = "EMRE";
  return (
    <>
      <div style={{ backgroundColor: "tomato" }}>
        <h4>
          Merhaba {name} {lastName}
        </h4>
      </div>
      <Header />
      <Main />
      <Footer />
    </>
  );
}
export default App;

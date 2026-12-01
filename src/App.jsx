import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import RegisterForm from "./components/RegisterForm.jsx";

const App = () => (
<>
<Header />
<main>
<Panel id="register" title="Registro">
<RegisterForm />
</Panel>
</main>
<Footer />
</>
);

export default App;
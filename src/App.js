import Header from "./component/Header";
import {Footer} from "./component/Footer";
import Student from "./component/Student";

function App() {
  const std1 = {name: 'Jeeranan Thaoun', id:'6802041510082', section:'TCT' };
 

  return (
    <div>
      <Header />
      <Student stdInfo={std1} />
      <Footer />
    </div>
  );
}

export default App;

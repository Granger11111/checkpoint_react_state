import { Component } from "react";
import "./App.css";

class App extends Component {
  
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Steve Jobs",
        bio: "A passionate software developer who loves building web applications.",
        imgSrc:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg/500px-Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg",
        profession: "Full Stack Developer",
      },
      shows: true,
    };
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={Person.imgSrc}
              alt="Profile"
              style={{ width: "150px", borderRadius: "50%" }}
            />
            <h2>{Person.fullName}</h2>
            <h4>{Person.profession}</h4>
            <p>{Person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;

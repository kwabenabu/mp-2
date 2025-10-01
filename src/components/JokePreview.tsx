import styled from "styled-components";
import type { Joke } from "../type";

const AllJokesDiv = styled.div`
    display: flex;
    flex-flow: row wrap;    
    justify-content: space-evenly;
    background-color: bisque;
`;
// this is from the tazmanian github profs code similar structure
const SingleJokeDiv = styled.div<{status: string}>`
    display: flex;
    flex-direction: column;   
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1%;
    background-color: ${(props)=>(props.status === "programming" ? 'darkorange' : 'gray')};
    color: ${(props) => (props.status !== "programming" ? 'white' : 'black')};
    border: 3px darkred solid;
    font: italic small-caps bold calc(2px + 1vw) Papyrus, fantasy;
    text-align: center;
`;

export default function JokePreview(props : { data: Joke[] } ){
    return (
        <AllJokesDiv>
            {
                props.data.map((joke: Joke) =>
                    // mapping from the created joke type
                    <SingleJokeDiv key={joke.id} status={joke.type}>
                        <h1>{joke.setup}</h1>
                        <p>{joke.type !== "general" ? "(Not General)" : ""}</p>
                        <p>{joke.punchline}</p>
                        <p>ID: {joke.id}</p>
                    </SingleJokeDiv>
                )
            }
        </AllJokesDiv>
    );
}

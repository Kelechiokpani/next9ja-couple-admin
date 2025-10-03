import React from 'react';
import styled, { keyframes } from 'styled-components';

const glitch = keyframes`
  1% {
    transform: rotateX(10deg) skewX(90deg);
  }
  2% {
    transform: rotateX(0deg) skewX(0deg);
  }
`;

const noise1 = keyframes`
  0% {
    clip-path: inset(30px 0 70px 0);
  }
  100% {
    clip-path: inset(40px 0 60px 0);
  }
`;

const noise2 = keyframes`
  0% {
    clip-path: inset(50px 0 50px 0);
  }
  100% {
    clip-path: inset(60px 0 40px 0);
  }
`;

const fudge = keyframes`
  from {
    transform: translate(0px, 0px);
  }
  to {
    transform: translate(0px, 2%);
  }
`;

const glitch2 = keyframes`
  1% {
    transform: rotateX(10deg) skewX(70deg);
  }
  2% {
    transform: rotateX(0deg) skewX(0deg);
  }
`;

const Body = styled.body`
  background: black;
  font-family: 'Oswald', sans-serif;
  font-style: italic;
`;

const Container = styled.div`
  position: absolute;
  transform: translate(-50%, -50%);
  top: 40%;
  left: 50%;
`;

const Glitch = styled.div`
  color: rgb(223, 191, 191);
  position: relative;
  font-size: 9vw;
  animation: ${glitch} 5s 5s infinite;

  &::before {
    content: attr(data-text);
    position: absolute;
    left: -2px;
    text-shadow: -5px 0 magenta;
    background: black;
    overflow: hidden;
    top: 0;
    animation: ${noise1} 3s linear infinite alternate-reverse, ${glitch} 5s 5.05s infinite;
  }

  &::after {
    content: attr(data-text);
    position: absolute;
    left: 2px;
    text-shadow: -5px 0 lightgreen;
    background: black;
    overflow: hidden;
    top: 0;
    animation: ${noise2} 3s linear infinite alternate-reverse, ${glitch} 5s 5s infinite;
  }
`;

const Scanlines = styled.div`
  overflow: hidden;
  mix-blend-mode: difference;

  &::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background: repeating-linear-gradient(
      to bottom,
      transparent 0%,
      rgba(255, 255, 255, 0.05) 0.5%,
      transparent 1%
    );
    animation: ${fudge} 7s ease-in-out alternate infinite;
  }
`;

const Glow = styled(Glitch)`
  text-shadow: 0 0 1000px rgb(223, 191, 191);
  color: transparent;
  position: absolute;
  top: 0;
`;

const Subtitle = styled.p`
  font-family: Arial, Helvetica, sans-serif;
  font-weight: 100;
  font-size: 0.8vw;
  color: rgba(165, 141, 141, 0.4);
  text-transform: uppercase;
  letter-spacing: 1em;
  text-align: center;
  position: absolute;
  left: 17%;
  animation: ${glitch2} 5s 5.02s infinite;
`;

const AnimationText = () => {
    return (
        <Body>
            <Container>
                <Glitch data-text="ELISABÉTH">ELISABÉTH</Glitch>
                <Glow data-text="ELISABÉTH">ELISABÉTH</Glow>
                <Subtitle>IMPRACTICAL DEVELOPER</Subtitle>
            </Container>
            <Scanlines />
        </Body>
    );
};

export default AnimationText;

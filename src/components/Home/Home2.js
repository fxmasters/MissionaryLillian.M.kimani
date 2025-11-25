import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Born again christian who  received a call to serve God in Cambodia
               south East Asia Mission Field.(neighbouring Vietnam
               ), where He took me in His own ways and lived and served.
              <br />
              <br />
              I first served as follows
              <i>
                <b className="purple">
                  {" "}
                  NOV. 2006-JAN.2015{" "}
                </b>
              </i>
              Then
              <br />
              <br />
              proceeded
              <i>
                <b className="purple">
                  {" "}
                  December, 2019- to date{" "}
                </b>
              </i>
              The official religion of Cambodia is Budhism.As per recent religious polls by 
              Joshua project.org as per 6th June,2023.
              <br />
              <br />
              Also the fate of Cambodia shocked the world when the radical communist
              <b className="purple"> Khmer Rouge </b>under its leader Pol pot,seized power
              in{" "}
              <i>
                <b className="purple">1975-1900</b> after 17 years of guerilla warfare killing over
                1.7m.Peace has reigned in Cambodia since{" "}
                <b className="purple">1998</b>.
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;

import React from 'react';
import { MDBFooter, MDBContainer, MDBIcon, MDBBtn } from 'mdb-react-ui-kit';

function Footer() {
  return (
    <MDBFooter className="bg-light text-center text-white w-full shadow-lg">
      <MDBContainer className="p-4 pb-0">
        <section className="mb-4">
          <MDBBtn floating className="m-1" style={{ backgroundColor: "#3b5998" }}>
            <MDBIcon fab icon="facebook-f" />
          </MDBBtn>
          <MDBBtn floating className="m-1" style={{ backgroundColor: "#55acee" }}>
            <MDBIcon fab icon="twitter" />
          </MDBBtn>
          <MDBBtn floating className="m-1" style={{ backgroundColor: "#dd4b39" }}>
            <MDBIcon fab icon="google" />
          </MDBBtn>
          <MDBBtn floating className="m-1" style={{ backgroundColor: "#ac2bac" }}>
            <MDBIcon fab icon="instagram" />
          </MDBBtn>
          <MDBBtn floating className="m-1" style={{ backgroundColor: "#0082ca" }}>
            <MDBIcon fab icon="linkedin-in" />
          </MDBBtn>
          <MDBBtn floating className="m-1" style={{ backgroundColor: "#333333" }}>
            <MDBIcon fab icon="github" />
          </MDBBtn>
        </section>
      </MDBContainer>

      <div className="text-center p-3 bg-black bg-opacity-20">
        © 2020 Copyright:
        <a className="text-white" href="https://mdbootstrap.com/">MDBootstrap.com</a>
      </div>
    </MDBFooter>
  );
}

export default Footer;

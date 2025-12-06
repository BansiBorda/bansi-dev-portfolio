import styled from 'styled-components';
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg"
import { Form } from "../Form/Form";
import { Container } from './styles';


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Ready to get started on your project? </p>
        <p>Contact me now for a Free consultation.</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:bansiborda123@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="mailto:bansiborda123@gmail.com">bansiborda123@gmail.com</a>
        </div>
        <div>
        <a href="tel:+919724396801"><img src={phoneIcon} alt="Phone No" /></a>
          <a href="tel:+919724396801">(+91)9724396801</a>
        </div>  
      </div>
      <Form></Form>
    </Container>
  )
}
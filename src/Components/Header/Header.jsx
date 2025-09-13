import React, { useState } from 'react';
import logo from '../../Assets/Logo/logo.png'
import CatIcon from '../../Assets/Logo/smile.png'
import './style.css'
import DogIcon from '../../Assets/Logo/dog.png'
import SmallPetIcon from '../../Assets/Logo/puppy-small-pet-dog-shape.png'
import PetsMedicineIcon from '../../Assets/Logo/emergency.png'
import BrandIcon from '../../Assets/Logo/tag.png'
import ApplicationIcon from '../../Assets/Logo/application.png'
import TypingPlaceholderInput from '../TypingPlaceholder/TypingPlaceholder';

const Header = () => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand" to="">
            <img src={logo} alt="" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <i className="fa-solid fa-xmark"></i>
            ) : (
              <i className="fa-solid fa-bars"></i>
            )}
          </button>

          <div className={`navbar_collapse ${isOpen ? "show" : ""}`}>

            <ul className="navbar-nav ">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" to="/">
                  <img src={CatIcon} alt="" /> Cats</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" to="">
                  <img src={DogIcon} alt="" /> Dogs</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" to="">
                  <img src={SmallPetIcon} alt="" /> Small Pets</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" to="">
                  <img src={PetsMedicineIcon} alt="" /> Pet Meds.</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" to="">
                  <img src={BrandIcon} alt="" /> Brands</a>
              </li>


              <li className="nav-item">
                <a className="nav-link" to="">
                  <img src={ApplicationIcon} alt="" /> Explore</a>
              </li>
            </ul>


          </div>

          <form className="d-flex search_container_element">
            <div className='search_container'>
              {/* <input
                className="form-control "
                // type="search"
                placeholder="Search for drools, whiskas..."
                aria-label="Search"
              /> */}

              <TypingPlaceholderInput
                className="form-control"
                placeholders={[
                  "Search for drools, whiskas...",
                  "Search for dry food, wet food...",
                  "Find cat food, dog food, toys..."
                ]}
              />

              <div>
                <svg width="22" height="22" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.9175 11.835C4.26363 11.835 2.86407 11.2621 1.71881 10.1162C0.573542 8.97032 0.000607404 7.57075 4.81685e-07 5.9175C-0.000606441 4.26424 0.572329 2.86468 1.71881 1.71881C2.86528 0.572935 4.26485 0 5.9175 0C7.57015 0 8.97001 0.572935 10.1171 1.71881C11.2642 2.86468 11.8368 4.26424 11.835 5.9175C11.835 6.58511 11.7288 7.21479 11.5164 7.80654C11.3039 8.39829 11.0156 8.92176 10.6515 9.37696L15.7496 14.4751C15.9165 14.642 16 14.8544 16 15.1124C16 15.3703 15.9165 15.5827 15.7496 15.7496C15.5827 15.9165 15.3703 16 15.1124 16C14.8544 16 14.642 15.9165 14.4751 15.7496L9.37696 10.6515C8.92177 11.0156 8.39829 11.3039 7.80654 11.5164C7.21479 11.7288 6.58511 11.835 5.9175 11.835ZM5.9175 10.0142C7.05548 10.0142 8.02291 9.61608 8.8198 8.8198C9.61669 8.02352 10.0148 7.05608 10.0142 5.9175C10.0136 4.77891 9.61548 3.81178 8.8198 3.0161C8.02413 2.22043 7.05669 1.82198 5.9175 1.82077C4.7783 1.81955 3.81117 2.218 3.0161 3.0161C2.22103 3.81421 1.82259 4.78134 1.82077 5.9175C1.81895 7.05366 2.21739 8.02109 3.0161 8.8198C3.81481 9.61851 4.78194 10.0167 5.9175 10.0142Z" fill="#005757" />
                </svg>
              </div>
            </div>

            <a className='shopping_btn me-3' to="" type='button'>
              <svg width="24" height="24" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 16.7193C1 15.5146 1.47411 14.3592 2.31802 13.5073C3.16193 12.6554 4.30653 12.1768 5.5 12.1768H14.5C15.6935 12.1768 16.8381 12.6554 17.682 13.5073C18.5259 14.3592 19 15.5146 19 16.7193C19 17.3217 18.7629 17.8994 18.341 18.3253C17.919 18.7513 17.3467 18.9906 16.75 18.9906H3.25C2.65326 18.9906 2.08097 18.7513 1.65901 18.3253C1.23705 17.8994 1 17.3217 1 16.7193Z" stroke="white" stroke-linejoin="round" />
                <path d="M10 7.63435C11.864 7.63435 13.375 6.10904 13.375 4.22748C13.375 2.34592 11.864 0.820618 10 0.820618C8.13604 0.820618 6.625 2.34592 6.625 4.22748C6.625 6.10904 8.13604 7.63435 10 7.63435Z" stroke="white" />
              </svg>

            </a>

            <a className='shopping_btn' to="" type='button'>
              <svg width="24" height="24" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.7002 16.6644C6.06987 16.6644 6.42561 16.8121 6.68848 17.0775C6.95155 17.343 7.09961 17.7048 7.09961 18.0823C7.09954 18.4597 6.9514 18.8208 6.68848 19.0862C6.4256 19.3516 6.0699 19.5003 5.7002 19.5003C5.33043 19.5003 4.97483 19.3516 4.71191 19.0862C4.4489 18.8207 4.29987 18.4598 4.2998 18.0823C4.2998 17.2896 4.92626 16.6644 5.7002 16.6644ZM15.2002 16.6644C15.5699 16.6644 15.9256 16.8121 16.1885 17.0775C16.4516 17.343 16.5996 17.7048 16.5996 18.0823C16.5995 18.4597 16.4514 18.8208 16.1885 19.0862C15.9256 19.3516 15.5699 19.5003 15.2002 19.5003C14.8304 19.5003 14.4748 19.3516 14.2119 19.0862C13.9489 18.8207 13.7999 18.4598 13.7998 18.0823C13.7998 17.2896 14.4263 16.6644 15.2002 16.6644ZM2.78809 1.32062L3.5459 2.94952L3.68066 3.23859H18.0498C18.1676 3.23859 18.2815 3.28592 18.3662 3.3714C18.4511 3.45712 18.5 3.57434 18.5 3.69757C18.5 3.76463 18.4782 3.85269 18.4297 3.9671L15.0469 10.14C14.807 10.5741 14.3429 10.8694 13.8223 10.8694H6.44824L6.30664 11.1292L5.45117 12.6927L5.41992 12.7493L5.4043 12.8118L5.37598 12.9271L5.36133 12.9866V13.0472C5.36133 13.2419 5.43839 13.4296 5.57617 13.5687C5.71402 13.7078 5.90166 13.7873 6.09863 13.7874H16.5996V14.7054H5.7002C5.33042 14.7054 4.97483 14.5567 4.71191 14.2913C4.44888 14.0258 4.29985 13.6649 4.2998 13.2874C4.2998 13.0364 4.36416 12.7998 4.46973 12.6009L4.46875 12.5999L5.75781 10.2581L5.88086 10.0345L5.77246 9.80499L2.35254 2.5257L2.21777 2.23859H0.5V1.32062H2.78809ZM4.42969 4.86847L6.67188 9.66339L6.80664 9.95148H14.5459L14.6875 9.69269L17.3291 4.89777L17.7373 4.15656H4.09766L4.42969 4.86847Z" stroke="white" />
              </svg>


            </a>
          </form>
        </div>
      </nav>
    </div>
  )
}

export default Header;

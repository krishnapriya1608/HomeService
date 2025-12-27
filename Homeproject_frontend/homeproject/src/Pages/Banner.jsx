import React from "react";
import { motion } from "framer-motion";
import banner from "../assets/images/plumber-1.png"
import leaf from '../assets/images/leafs.png'
import deep from '../assets/images/DEEPSVG.jpeg'
import homes from '../assets/images/homes.jpeg'
import homes1 from '../assets/images/homes1.png'
import homes2 from '../assets/images/homes2.jpeg'

function Banner() {
  return (
    <div
      style={{
        backgroundImage: `url(${homes}), url(${homes})`,
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundPosition: "-120px -40px, calc(1160px - 20px)",
        backgroundSize: "250px, 220px",
      }}
      className="w-full min-h-[60vh] overflow-hidden p-6 rounded-3xl"
    >
      {/* Heading Animation */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 2, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-3xl font-bold mt-12 mb-6 !text-black-400"
        style={{ fontFamily: "Libre Baskerville, serif",fontWeight:"bold" }}
      >
        House Harmony
      </motion.h1>

      <div className="flex justify-between mt-10 items-center">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -80, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-content-center"

        >
         
         

          <img
            src={homes2}
            alt="Service Banner"
            className="w-[410px]  ms-[30px] h-auto mix-blend-multiply rounded-2"
          />


        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className=" max-w-xl"
        >
          <p style={{ fontFamily: "Dancing Script, cursive" }} className="text-5xl !text-black-500 font-semibold mb-4 me-5">
            Your Problems, Our Solutions
          </p>
          <p style={{ fontFamily: "Whisper, cursive" }} className="text-xl text-black leading-relaxed">
            No matter what challenges you face at home, our skilled experts are
            dedicated to turning your problems into practical, reliable
            solutions you can trust.
          </p>
          <div className="flex justify-between me-5 mt-5">
            <div style={{ fontFamily: "Dancing Script, cursive" }} className="w-32 h-[120px] bg-gray-800  rounded-[5px_10px_5px_10px] text-center">
              <h1 className="!text-white !mt-6 !text-3xl">12K</h1>
              <p className="text-white">
                Projects
                Created
              </p>
            </div>

            <div style={{ fontFamily: "Dancing Script, cursive" }} className="text-white w-32 h-[120px] bg-gray-800 rounded-[5px_10px_5px_10px] text-center">
              <h1 className="!text-white !mt-6 !text-3xl text-lg">30</h1>
              <p>Years of Experience</p>
            </div>

            <div style={{ fontFamily: "Dancing Script, cursive" }} className="w-32 h-[120px] bg-gray-800 rounded-[5px_10px_5px_10px] text-center">
              <h1 className="!text-white !mt-6 !text-3xl text-lg">8K</h1>
              <p className="text-white">Satisfied Customers</p>
            </div>
          </div>
        </motion.div>




      </div>

    </div>
  );
}

export default Banner;

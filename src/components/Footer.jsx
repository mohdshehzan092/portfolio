import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi"

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 px-6 mt-40">
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center">
                <h2
                className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent"
                >Mohd shehzan</h2>
                <h3
                className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
                    mohdshehzan48@gmail.com</h3>

                <div>
                    <h3 className="text-xl font-semibold mb-4 text-purple-200">
                        Connect
                    </h3>
                    <div className="flex space-x-4">
                        <a className="text-gray-700 hover:text-violet-400 transition-colors" href="https://github.com/mohdshehzan092">
                            <FiGithub className="w-10 h-10"/>
                        </a>
                        <a className="text-gray-700 hover:text-violet-400 transition-colors" href="https://www.instagram.com/shezu__20?utm_source=qr&igsh=MXJuNnN5NTgzaHV3Yw==">
                            <FiInstagram className="w-10 h-10"/>
                        </a>
                        <a className="text-gray-700 hover:text-violet-400 transition-colors" href="https://www.linkedin.com/in/mohd-shehzan-091abb337?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
                            <FiLinkedin className="w-10 h-10"/>
                        </a>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                <p className="text-gray-500 text-sm">
                    @ 2025 Mohd. shehzan. All rights reserved.
                </p>

                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a className="text-gray-500 hover:text-white text-sm transition-colors" href="#">
                        Privacy Policy
                    </a>
                    <a className="text-gray-500 hover:text-white text-sm transition-colors" href="#">
                        Terms of Service
                    </a>
                    <a className="text-gray-500 hover:text-white text-sm transition-colors" href="#">
                        Cookie policy
                    </a>
                </div>

            </div>
        </div>

    </footer>
)
}

export default Footer
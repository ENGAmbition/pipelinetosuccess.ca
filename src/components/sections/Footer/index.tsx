import { FC, JSX } from "react";
import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaArrowRight,
} from "react-icons/fa";
import Link from "next/link";
import PipelineLogoLong from "@/components/icons/PipelineLogoLong";

const FooterSection: FC = (): JSX.Element => {
  return (
    <section
      id="footer"
      className="bg-brand-neutral-50 mx-auto flex w-full flex-col items-center justify-center pb-12 pl-12 pr-8"
    >
      <div className="grid w-full max-w-4xl grid-cols-1 gap-10 py-20 lg:grid-cols-2 lg:gap-20 xl:max-w-5xl 2xl:max-w-7xl">
        <div className="flex w-full max-w-sm flex-col items-start justify-start gap-4">
          <PipelineLogoLong className="-mx-3 -my-14" />
          <p className="text-brand-neutral-600 max-w-sm text-left">
            Connecting academia and career with practical experiences that shape
            the future of students at Guelph and beyond.
          </p>

          <div className="flex flex-row items-start justify-start gap-3">
            <Link
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 hover:bg-gray-200"
            >
              <FaFacebookF size={24} />
            </Link>
            <Link
              href="https://www.twitter.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 hover:bg-gray-200"
            >
              <FaTwitter size={24} />
            </Link>
            <Link
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 hover:bg-gray-200"
            >
              <FaLinkedinIn size={24} />
            </Link>
          </div>
        </div>

        <div className="grid w-full max-w-2xl grid-cols-2 items-start gap-12 sm:grid-cols-3 sm:gap-20">
          <div className="flex flex-col items-start justify-start gap-2">
            <h3 className="text-xl font-medium">Resources</h3>

            <ul className="list-disc pl-4">
              <li>
                <Link
                  href="#"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  New
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  Tutorials
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start justify-start gap-2">
            <h3 className="text-xl font-medium">Company</h3>

            <ul className="list-disc pl-4">
              <li>
                <Link
                  href="/programs"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/initiatives"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  Initiatives
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-brand-neutral-600 text-sm hover:underline"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start justify-start gap-2">
            <h3 className="text-xl font-medium">Stay up to date</h3>

            <Link
              href="#updates"
              className="text-brand-neutral-600 text-sm hover:underline"
            >
              Subscribe to our newsletter
            </Link>
          </div>
        </div>
      </div>

      <hr className="my-2 w-full border-gray-400" />

      <div className="text-brand-neutral-600 mt-8 flex w-full justify-between text-sm">
        <div>@2024 Pipeline Ltd, all rights reserved</div>
        <br />
        <div>
          <Link
            href="/privacy-policy"
            className="text-brand-neutral-600 mr-4 text-sm hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-use"
            className="text-brand-neutral-600 mr-4 text-sm hover:underline"
          >
            Terms of Use
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;

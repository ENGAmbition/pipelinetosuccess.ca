import { FC, JSX } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import PipelineLogoLong from "@/components/icons/PipelineLogoLong";
import { Link } from "@nextui-org/react";

const FooterSection: FC = (): JSX.Element => {
  return (
    <section
      id="footer"
      className="flex w-full flex-col items-center justify-center bg-brand-neutral-50 pb-12 pl-12 pr-8"
    >
      <div className="grid w-full max-w-4xl grid-cols-1 gap-10 py-20 lg:grid-cols-2 lg:gap-20 xl:max-w-5xl 2xl:max-w-7xl">
        <div className="flex w-full max-w-sm flex-col items-start justify-start gap-4">
          <PipelineLogoLong className="-mx-3 -my-14" />
          <p className="max-w-sm text-left text-brand-neutral-600">
            Connecting academia and career with practical experiences that shape
            the future of students at Guelph and beyond.
          </p>

          <div className="flex flex-row items-start justify-start gap-3">
            <Link
              href="https://www.facebook.com/profile.php?id=61559885638318"
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 hover:bg-gray-200"
            >
              <FaFacebookF size={24} />
            </Link>
            <Link
              href="https://x.com/pipelineguelph"
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 hover:bg-gray-200"
            >
              <FaTwitter size={24} />
            </Link>
            <Link
              href="https://www.linkedin.com/company/pipeline-to-success"
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 hover:bg-gray-200"
            >
              <FaLinkedinIn size={24} />
            </Link>
            <Link
              href="https://www.instagram.com/pipelineguelph"
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 hover:bg-gray-200"
            >
              <FaInstagram size={24} />
            </Link>
          </div>
        </div>

        <div className="grid w-full max-w-2xl grid-cols-2 items-start gap-12 sm:grid-cols-3 sm:gap-20">
          <div className="flex flex-col items-start justify-start gap-2">
            <h3 className="text-xl font-medium">Resources</h3>

            <ul className="list-disc pl-4">
              <li>
                <Link
                  href="/announcements"
                  className="text-sm text-brand-neutral-600 hover:underline"
                >
                  New
                </Link>
              </li>
              <li>
                <Link
                  href="/announcements"
                  className="text-sm text-brand-neutral-600 hover:underline"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.youtube.com/@pipelineguelph"
                  className="text-sm text-brand-neutral-600 hover:underline"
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
                  href="/#programs"
                  className="text-sm text-brand-neutral-600 hover:underline"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/#initiatives"
                  className="text-sm text-brand-neutral-600 hover:underline"
                >
                  Initiatives
                </Link>
              </li>
              <li>
                <Link
                  href="/#testimonials"
                  className="text-sm text-brand-neutral-600 hover:underline"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-sm text-brand-neutral-600 hover:underline"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start justify-start gap-2">
            <h3 className="text-xl font-medium">Stay up to date</h3>

            <Link
              href="https://forms.gle/JvBFeRmVgc8wSxVp6"
              className="text-sm text-brand-neutral-600 hover:underline"
            >
              Subscribe to our newsletter
            </Link>
          </div>
        </div>
      </div>

      <hr className="my-2 w-full border-gray-400" />

      <div className="mt-8 flex w-full flex-row justify-between text-sm text-brand-neutral-600">
        <div>@2024 Pipeline to Success, all rights reserved</div>

        <div className="mx-4 flex flex-col gap-2 sm:flex-row sm:gap-4">
          <Link
            href="/privacy-policy"
            className="text-sm text-brand-neutral-600 hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="text-sm text-brand-neutral-600 hover:underline"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;

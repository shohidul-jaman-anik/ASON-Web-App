import Image from "@/components/Image";

type LogoProps = {
    className?: string;
};

const Logo = ({ className }: LogoProps) => {
    return (
        <a
            className={`flex opacity-100 justify-center sm:justify-start md:justify-start items-center${
                className || ""
            }`}
            href="/"
        >
            {/* <Image
                className="m-auto dark:block"
                src="/images/logo-light.svg"
                width={152}
                height={48}
                alt="Synapse"
                priority
            /> */}

            <Image
                className="sm:hidden dark:hidden light:block"
                src="/images/logo-dark.svg"
                width={150}
                height={48}
                alt="Synapse"
                priority
            />

            <Image
                className="hidden sm:block dark:hidden light:block"
                src="/images/ason.png"
                width={100}
                height={21}
                alt="Synapse"
                priority
            />

            {/* <Image
                className="light:hidden dark:block"
                src="/images/logo-without-text.svg"
                width={32}
                height={32}
                alt="Synapse"
                priority
            /> */}
        </a>
    );
};

export default Logo;

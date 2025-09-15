import { FC } from "react";
import Image from "next/image";
import Link from "next/link";

const Header: FC = () => {
  return (
    <header className="flex items-center justify-center w-full py-6.5">
      <Link href="/">
        <Image src="/logo.svg" width={156} height={56} alt="logo" />
      </Link>
    </header>
  );
};

export default Header;

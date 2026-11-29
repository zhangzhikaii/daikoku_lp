import Link from "next/link";
import Image from "next/image";
import Icon from "../../../public/logo-veloxtokyo.svg";

type Props = {
  size: number;
  className?: string;
  href: string;
};

export default function VeloxTokyoLogo({ size, className, href }: Props) {
  return (
    <Link href={href} className={className}>
      <Image
        src={Icon}
        alt="Description"
        width={size}
        height={size}
        className="hover:opacity-70 transition"
      />
    </Link>
  );
}

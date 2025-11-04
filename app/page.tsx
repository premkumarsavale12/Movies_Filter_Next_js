import Link from "next/link";

export default function Page() {
  return (
    <>
      <h1> This is Main Page </h1>
       <Link href={"/movies"}>Go to Movies Page </Link>
    </>
  )
}
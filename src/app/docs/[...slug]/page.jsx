export default async function Docs({ params }) {
  const slug = params.slug;

  // if (!slug) {
  //   return <h1>Loading...</h1>; // or return null if you prefer a blank screen
  // }
  if (slug.length === 2) {
    return <h1>hello darling</h1>;
  } else if (slug.length === 1) {
    return <h1>Documentation for memu {slug[0]}</h1>;
  } else if (slug.length > 2) {
    return <h1>My name is {slug[2]}</h1>;
  }

  return <h1>Documentation Page</h1>;
}
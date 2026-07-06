import BackButtonComponent from "../BackButtonComp";

const ProductDetail = async ({ params }: { params: Promise<{ ids: string[] }> }) => {
const {ids} = await params;

  return <div>
    <h1>Product Detail multiple slugs</h1>
    <BackButtonComponent/>
    {ids.join(", ")}</div>
}

export default ProductDetail
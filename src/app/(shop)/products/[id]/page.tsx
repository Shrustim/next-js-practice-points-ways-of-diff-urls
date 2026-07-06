import BackButtonComponent from "../BackButtonComp";

const ProductDetail = async ({ params }: { params: Promise<{ id: string }> }) => {
const {id} = await params;

  return <div>
    <h1>Product Detail</h1>
    <BackButtonComponent/>
    {id}</div>
}

export default ProductDetail
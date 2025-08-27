import Document from "./Document"
import C_series from "./Cseries"
import G_serries from "./Gseries"
import S_series from "./Sseries"

const Product = () => {

  return (
    <div className="pt-16">
      <S_series />
      <G_serries />
      <C_series />
      <Document />
    </div>
  )
}
export default Product

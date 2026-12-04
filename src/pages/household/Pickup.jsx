// Person A · /buy/pickup/:orderId · SMS + QR + confirm receipt
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { PhoneFrame, Button, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function Pickup() {
  const { orderId } = useParams();
  const { getOrder, getBatch, confirmReceipt } = useDemo();
  const order = getOrder(orderId);
  if (!order) return <PhoneFrame title="Not found" back="/buy/orders"><p>This order does not exist.</p></PhoneFrame>;
  const batch = getBatch(order.batchId);
  return (
    <PhoneFrame title="Pickup" back="/buy/orders">
      <Stub
        owner="Person A"
        title="Pickup and confirm"
        todo={[
          'SMS preview bubble: "Ekjot: your 2.4 kg green chilli from Jamal is ready at Green Court lobby, Wed 6–8 pm. Code EKJ-B3-0417."',
          'Big QR code of order.pickupCode (QRCodeSVG is already imported), plus the code as text.',
          'Confirm receipt button: confirmReceipt(order.id), then a success state: "Received. Jamal has been paid." Use the grower name from getGrower.',
        ]}
      />
      <QRCodeSVG value={order.pickupCode} size={160} />
      <Button onClick={() => confirmReceipt(order.id)} block disabled={order.collected}>
        {order.collected ? `Received: ${batch?.crop}` : 'Confirm receipt'}
      </Button>
    </PhoneFrame>
  );
}

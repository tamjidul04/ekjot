import { useState } from 'react';
import { AiForecastCard, Badge, Button, Card, PhoneFrame } from '../../components';
import { num, tk } from '../../lib/format.js';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import './grower.css';

const ADD_FARMER = 'add-farmer';

function FairPriceSuggestion() {
  const { t } = useLang();
  const range = `${tk(40)}–${num(45)}`;

  return (
    <Card className="gr-fair-price">
      <div className="gr-card-heading">
        <h2>{t('AI fair price suggestion', 'AI-এর ন্যায্য দামের পরামর্শ')}</h2>
        <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
      </div>
      <dl className="gr-facts">
        <div>
          <dt>{t('Local trader offer', 'স্থানীয় ব্যবসায়ীর প্রস্তাব')}</dt>
          <dd>{t(`${tk(30)}/kg`, `${tk(30)}/কেজি`)}</dd>
        </div>
        <div>
          <dt>{t('Ekjot suggestion', 'একজোটের পরামর্শ')}</dt>
          <dd>{t(`${range}/kg`, `${range}/কেজি`)}</dd>
        </div>
      </dl>
      <p className="muted small">
        {t(
          'Suggested from recent local market prices for this crop, so the farmer earns more than a trader sale.',
          'এই ফসলের সাম্প্রতিক স্থানীয় দর দেখে এই দাম প্রস্তাব করা হয়েছে, যাতে ব্যবসায়ীর কাছে বিক্রির চেয়ে কৃষক বেশি পান।',
        )}
      </p>
    </Card>
  );
}

function NewListingForm({ onCreate }) {
  const { batches, growers, getGrower, addGrower, addListing } = useDemo();
  const { t, tf } = useLang();
  const [growerId, setGrowerId] = useState('');
  const [showError, setShowError] = useState(false);
  const addingFarmer = growerId === ADD_FARMER;
  const selectedGrower = addingFarmer || getGrower(growerId) ? growerId : '';
  const crops = new Map(batches.filter((batch) => batch.cropBn).map((batch) => [batch.crop, batch]));

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = addingFarmer ? fields.get('name').trim() : '';
    const quantity = Number(fields.get('quantity'));
    const price = Number(fields.get('price'));

    if (!form.checkValidity() || !Number.isFinite(quantity) || !Number.isFinite(price) || (addingFarmer && !name)) {
      setShowError(true);
      return;
    }

    const farmerId = addingFarmer ? addGrower({ name, phone: fields.get('phoneType') }) : selectedGrower;
    onCreate(addListing({
      growerId: farmerId,
      crop: fields.get('crop'),
      kg: quantity,
      priceTkPerKg: price,
      farmerHarvestEstimate: fields.get('harvestDate'),
    }));
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <Card className="stack">
        <div>
          <label htmlFor="gr-farmer">{t('Farmer', 'কৃষক')}</label>
          <select id="gr-farmer" value={selectedGrower} onChange={(event) => setGrowerId(event.target.value)} required>
            <option value="" disabled>{t('Choose a farmer', 'কৃষক বেছে নিন')}</option>
            {growers.map((grower) => <option key={grower.id} value={grower.id}>{tf(grower, 'name')}</option>)}
            <option value={ADD_FARMER}>{t('+ Add farmer', '+ কৃষক যোগ করুন')}</option>
          </select>
        </div>
        {addingFarmer && (
          <fieldset className="gr-farmer-fields stack">
            <legend>{t('New demo farmer', 'নতুন ডেমো কৃষক')}</legend>
            <div>
              <label htmlFor="gr-farmer-name">{t('Made-up farmer name', 'কৃষকের কাল্পনিক নাম')}</label>
              <input id="gr-farmer-name" name="name" autoComplete="off" maxLength={60} required />
            </div>
            <div>
              <label htmlFor="gr-phone-type">{t('Phone type', 'ফোনের ধরন')}</label>
              <select id="gr-phone-type" name="phoneType" defaultValue="feature phone">
                <option value="feature phone">{t('Feature phone', 'ফিচার ফোন')}</option>
                <option value="none">{t('No phone', 'ফোন নেই')}</option>
              </select>
            </div>
          </fieldset>
        )}
        <div>
          <label htmlFor="gr-crop">{t('Crop', 'ফসল')}</label>
          <select id="gr-crop" name="crop" defaultValue="" required>
            <option value="" disabled>{t('Choose a crop', 'ফসল বেছে নিন')}</option>
            {[...crops.values()].map((batch) => <option key={batch.crop} value={batch.crop}>{tf(batch, 'crop')}</option>)}
          </select>
        </div>
        <div className="gr-listing-fields">
          <div>
            <label htmlFor="gr-quantity">{t('Available quantity (kg)', 'বিক্রির জন্য পরিমাণ (কেজি)')}</label>
            <input id="gr-quantity" name="quantity" type="number" min="0.01" step="any" inputMode="decimal" required />
          </div>
          <div>
            <label htmlFor="gr-price">{t('Price per kg (Tk)', 'প্রতি কেজির দাম (টাকা)')}</label>
            <input id="gr-price" name="price" type="number" min="0.01" step="any" inputMode="decimal" required />
          </div>
        </div>
        <FairPriceSuggestion />
        <div>
          <label htmlFor="gr-harvest-date">{t('Farmer’s estimated harvest date', 'কৃষকের ধারণায় ফসল তোলার তারিখ')}</label>
          <input id="gr-harvest-date" name="harvestDate" type="date" max="9999-12-31" required />
        </div>
      </Card>
      {showError && (
        <p className="gr-form-error" role="alert">
          {t('Fill in every field and enter a positive quantity and price.', 'সব ঘর পূরণ করুন এবং পরিমাণ ও দাম শূন্যের বেশি দিন।')}
        </p>
      )}
      <Button type="submit" block>{t('Create listing', 'তালিকা তৈরি করুন')}</Button>
    </form>
  );
}

export default function NewListing() {
  const { getBatch, getGrower } = useDemo();
  const { t, tf } = useLang();
  const [createdId, setCreatedId] = useState(null);
  const batch = getBatch(createdId);
  const grower = batch && getGrower(batch.growerId);
  const name = tf(grower, 'name');

  return (
    <PhoneFrame title={t('List a crop', 'ফসল তালিকাভুক্ত করুন')} back="/grow">
      {batch ? (
        <div className="stack">
          <Card tone="tint">
            <div role="status">
              <h2 className="gr-flush">{t(`Listing created for ${name}`, `তালিকা তৈরি হয়েছে (কৃষক ${name})`)}</h2>
            </div>
          </Card>
          <AiForecastCard
            forecast={batch.forecast}
            farmerEstimate={batch.farmerHarvestEstimate}
            thresholdKg={batch.thresholdKg}
          />
          <p className="muted gr-flush">
            {t('The farmer confirms the final harvest date.', 'চূড়ান্তভাবে ফসল তোলার তারিখ কৃষকই ঠিক করবেন।')}
          </p>
          <div className="gr-actions">
            <Button to={`/grow/listing/${batch.id}`}>{t('View listing', 'তালিকা দেখুন')}</Button>
            <Button to="/grow" variant="secondary">{t('Back to listings', 'সব তালিকায় ফিরুন')}</Button>
          </div>
        </div>
      ) : <NewListingForm onCreate={setCreatedId} />}
    </PhoneFrame>
  );
}

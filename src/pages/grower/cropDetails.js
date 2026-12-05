// New listings store the crop name. Reuse its translation from the original demo batch.
export function cropDetails(batch, batches) {
  if (batch.cropBn) return batch;
  return batches.find((original) => original.crop === batch.crop && original.cropBn) ?? batch;
}

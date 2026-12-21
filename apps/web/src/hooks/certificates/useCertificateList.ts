import { useMemo, useState } from 'react';
import { certificates } from '@/data/certificates/certificates';
import {
  ALL_ISSUERS,
  filterByIssuer,
  listIssuers,
  sortByNewest,
} from '@/lib/certificates/certificateList';

const PAGE = 6;
const newest = sortByNewest(certificates);
const issuers = listIssuers(newest);

export function useCertificateList() {
  const [issuer, setIssuer] = useState(ALL_ISSUERS);
  const [limit, setLimit] = useState(PAGE);
  const matching = useMemo(() => filterByIssuer(newest, issuer), [issuer]);
  const visible = useMemo(() => matching.slice(0, limit), [matching, limit]);

  const selectIssuer = (next: string) => {
    setIssuer(next);
    setLimit(PAGE);
  };
  const showMore = () => {
    setLimit((current) => current + PAGE);
  };

  return {
    issuer,
    issuers,
    visible,
    shown: visible.length,
    total: matching.length,
    selectIssuer,
    showMore,
  };
}

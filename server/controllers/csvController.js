import Papa from 'papaparse';

const STATUS_VALUES = ['GOOD_LEAD_FOLLOW_UP', 'DID_NOT_CONNECT', 'BAD_LEAD', 'SALE_DONE'];
const DATA_SOURCE_VALUES = ['leads_on_demand', 'meridian_tower', 'eden_park', 'varah_swamy', 'sarjapur_plots'];

function normalizeHeader(header) {
  return header
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_ ]/g, ' ')
    .replace(/\s+/g, '_');
}

function normalizeValue(value) {
  return value?.toString().trim() || '';
}

function parsePhoneValues(value) {
  if (!value) return [];
  return value
    .toString()
    .split(/[;,|\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseEmailValues(value) {
  if (!value) return [];
  return value
    .toString()
    .split(/[;,|\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function findBestMatch(value, allowedValues) {
  if (!value) return '';
  const normalized = value.toString().trim().toLowerCase();
  for (const candidate of allowedValues) {
    if (normalized === candidate.toLowerCase()) return candidate;
  }
  const lower = normalized.replace(/[^a-z0-9]/g, '');
  return allowedValues.find((candidate) => candidate.toLowerCase().replace(/[^a-z0-9]/g, '') === lower) || '';
}

function buildFieldMap(headers) {
  const map = {};

  for (const [original, normalized] of Object.entries(headers)) {
    if (/^(name|full_name|contact_name|lead_name)$/.test(normalized)) map.name = original;
    if (/email|e_mail/.test(normalized)) map.email = original;
    if (/country.*code|code.*country|dial.*code/.test(normalized)) map.country_code = original;
    if (/mobile|phone|contact|cell|whatsapp/.test(normalized) && !map.mobile_without_country_code) {
      map.mobile_without_country_code = original;
    }
    if (/company|organization|organisation|business|firm/.test(normalized)) map.company = original;
    if (/city/.test(normalized)) map.city = original;
    if (/state|province/.test(normalized)) map.state = original;
    if (/country/.test(normalized) && !/country.*code/.test(normalized)) map.country = original;
    if (/owner|assigned|lead_owner|salesperson|rep/.test(normalized)) map.lead_owner = original;
    if (/status|lead_status|stage/.test(normalized)) map.crm_status = original;
    if (/note|remark|comment|remarks|crm_note/.test(normalized)) map.crm_note = original;
    if (/source|campaign|origin|data_source/.test(normalized)) map.data_source = original;
    if (/possession|move.*in|handover|delivery/.test(normalized)) map.possession_time = original;
    if (/description|details|message|info/.test(normalized)) map.description = original;
    if (/created|created_at|timestamp|date|time/.test(normalized)) map.created_at = original;
  }

  return map;
}

function extractLead(row, fieldMap) {
  const raw = Object.fromEntries(Object.entries(row).map(([key, value]) => [key, normalizeValue(value)]));
  const result = {
    created_at: '',
    name: '',
    email: '',
    country_code: '',
    mobile_without_country_code: '',
    company: '',
    city: '',
    state: '',
    country: '',
    lead_owner: '',
    crm_status: '',
    crm_note: '',
    data_source: '',
    possession_time: '',
    description: '',
  };

  const emails = parseEmailValues(raw[fieldMap.email]);
  const phones = parsePhoneValues(raw[fieldMap.mobile_without_country_code] || raw[fieldMap.country_code]);

  result.email = emails[0] || '';
  result.mobile_without_country_code = phones[0] || '';

  if (emails.length > 1) {
    result.crm_note += `Additional emails: ${emails.slice(1).join(', ')}.`;
  }
  if (phones.length > 1) {
    result.crm_note += `${result.crm_note ? ' ' : ''}Additional phones: ${phones.slice(1).join(', ')}.`;
  }

  result.country_code = normalizeValue(raw[fieldMap.country_code]);
  result.name = normalizeValue(raw[fieldMap.name]);
  result.company = normalizeValue(raw[fieldMap.company]);
  result.city = normalizeValue(raw[fieldMap.city]);
  result.state = normalizeValue(raw[fieldMap.state]);
  result.country = normalizeValue(raw[fieldMap.country]);
  result.lead_owner = normalizeValue(raw[fieldMap.lead_owner]);
  result.crm_note = result.crm_note.trim();
  result.data_source = findBestMatch(raw[fieldMap.data_source], DATA_SOURCE_VALUES);
  result.possession_time = normalizeValue(raw[fieldMap.possession_time]);
  result.description = normalizeValue(raw[fieldMap.description]);

  if (!result.crm_note && fieldMap.crm_note) {
    result.crm_note = normalizeValue(raw[fieldMap.crm_note]);
  }

  const status = normalizeValue(raw[fieldMap.crm_status]);
  result.crm_status = findBestMatch(status, STATUS_VALUES);

  const created = normalizeValue(raw[fieldMap.created_at]);
  const parsedDate = new Date(created);
  if (created && !Number.isNaN(parsedDate.getTime())) {
    result.created_at = parsedDate.toISOString();
  }

  if (result.email || result.mobile_without_country_code) {
    return result;
  }

  return null;
}

export function parseCsvFile(csv) {
  return new Promise((resolve, reject) => {
    Papa.parse(csv, {
      header: true,
      skipEmptyLines: true,
      transformHeader: normalizeHeader,
      complete: ({ data, errors, meta }) => {
        if (errors.length > 0) {
          return reject(errors[0]);
        }

        const headers = Object.keys(data[0] || {}).reduce((acc, header) => {
          acc[header] = header;
          return acc;
        }, {});

        const fieldMap = buildFieldMap(headers);
        const imported = [];
        const skippedRecords = [];

        data.forEach((row, index) => {
          const record = extractLead(row, fieldMap);
          if (record) {
            imported.push(record);
          } else {
            skippedRecords.push({ row: index + 1, values: row });
          }
        });

        resolve({
          imported,
          skipped: skippedRecords.length,
          total: data.length,
          skippedRecords,
        });
      },
      error: reject,
    });
  });
}

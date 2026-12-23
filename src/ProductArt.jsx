import React from 'react';

export default function ProductArt({ product }) {
  const { id, color, backdrop } = product;
  const type = id.startsWith('vessel') ? 'vase' : id.startsWith('lamp') ? 'lamp' : id;
  const gradient = 'shade-' + id;
  return <svg className="product-art" viewBox="0 0 360 270" role="img" aria-label={product.name + ' illustration'}>
    <defs><linearGradient id={gradient} x1="0" x2="1" y1="0" y2=".3"><stop stopColor={color}/><stop offset=".48" stopColor={color}/><stop offset="1" stopColor="#39342e" stopOpacity=".85"/></linearGradient></defs>
    <rect width="360" height="270" fill={backdrop}/><path d="M0 210 Q170 195 360 211 V270 H0Z" fill="#fff" opacity=".17"/>
    <ellipse cx="191" cy="229" rx="94" ry="12" fill="#47392b" opacity=".19"/>
    {type === 'vase' && <g><path d="M154 64 Q180 57 206 64 L204 91 Q245 118 240 171 Q238 221 180 224 Q122 221 120 171 Q115 118 156 91Z" fill={'url(#'+gradient+')'}/><ellipse cx="180" cy="64" rx="26" ry="6" fill="#694638"/><ellipse cx="180" cy="64" rx="19" ry="3" fill="#3f3229"/><path d="M137 143 Q131 187 157 204" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="4" strokeLinecap="round"/></g>}
    {type === 'lamp' && <g><path d="M173 113h14v97h-14z" fill={'url(#'+gradient+')'}/><ellipse cx="180" cy="213" rx="48" ry="10" fill={color}/><path d="M132 63 Q180 48 228 63 L248 123 Q180 139 112 123Z" fill="#eee2c6"/><ellipse cx="180" cy="63" rx="48" ry="8" fill="#f7edd5"/><path d="M125 120 Q180 132 236 120" fill="none" stroke="#c9b99b" strokeWidth="2"/></g>}
    {type === 'bowl' && <g><path d="M91 147 Q110 222 180 222 Q250 222 269 147Z" fill={'url(#'+gradient+')'}/><ellipse cx="180" cy="147" rx="89" ry="20" fill="#d1ac85"/><ellipse cx="180" cy="147" rx="77" ry="13" fill="#967455"/></g>}
    {type === 'cup' && <g>{[0,1].map((n)=><g key={n} transform={'translate('+(n*91-27)+' '+(n*12-6)+')'}><path d="M160 125 C202 108 208 171 167 172" fill="none" stroke={color} strokeWidth="12"/><path d="M103 120 L110 185 Q135 202 163 185 L171 120Z" fill={'url(#'+gradient+')'}/><ellipse cx="137" cy="120" rx="34" ry="8" fill="#694333"/></g>)}</g>}
  </svg>;
}

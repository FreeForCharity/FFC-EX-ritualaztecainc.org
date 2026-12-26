import type { Lang } from '@/lib/i18n'
import React, { CSSProperties, IframeHTMLAttributes } from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'
import PendingNote from '@/components/ui/PendingNote'
import {
  donateHref,
  donationEmbedUrl,
  isPending,
  isSupportingOrgSite,
  siteConfig,
} from '@/lib/site.config'

interface ExtendedIframeProps extends IframeHTMLAttributes<HTMLIFrameElement> {
  allowpaymentrequest?: string
  allowtransparency?: string
}

const Index = ({ lang }: { lang?: Lang }) => {
  const es = lang === 'es'
  const donationFormStyle: CSSProperties = {
    position: 'absolute',
    border: '0',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: '100%',
    height: '100%',
  }

  // Only the supporting organization's own site embeds its (endowment) form;
  // a charity's site links to its own donation page, else emails the charity.
  const embedUrl = donationEmbedUrl()
  const donateLink = donateHref()
  // The email fallback needs an address to write to: with no donation URL and
  // no contact email (e.g. both pending) there is no link to offer at all.
  const hasDonateLink = /^https:/i.test(donateLink) || siteConfig.contactEmail.trim() !== ''
  const donationPending = isPending('donationUrl')
  // A legal claim: only for a label stating 501(c)(3) status, never a "pre-" one.
  const taxLabel = siteConfig.taxStatusLabel
  const recognized501c3 = /501\s*\(?c\)?\s*\(?3/i.test(taxLabel) && !/\bpre\b/i.test(taxLabel)
  const donationFormProps: ExtendedIframeProps = {
    title: 'Donation form powered by Zeffy',
    style: donationFormStyle,
    src: embedUrl ?? undefined,
    loading: 'lazy',
    allowpaymentrequest: '',
    allowtransparency: 'true',
  }

  return (
    <div id="donate">
      <div className="w-[90%] mx-auto py-[27px] mb-[60px] px-[20px] max-w-[1280px]">
        <h2 className="font-[400] text-[40px] lg:text-[48px] leading-[100%] tracking-[0] text-center mx-auto mb-[8px] faustina-font">
          Xicpalehui {siteConfig.name}
        </h2>
        <p className="mb-[60px] text-center text-[18px] text-gray-600 lato-font">
          {es ? 'Apoye a' : 'Support'} {siteConfig.name}
        </p>

        {/* Phones show the appeal and button first; wide screens put the photo on the left */}
        <div className="flex items-center flex-col lg:flex-row gap-[40px]">
          <div className="w-full lg:w-[50%] flex flex-col items-center gap-[20px]">
            <p className="font-[400] text-[25px] leading-[150%] tracking-[0] text-center lato-font">
              {es
                ? `Al donar, usted ayuda a impulsar la misión de ${siteConfig.name}.`
                : isSupportingOrgSite()
                  ? 'By donating you help drive our mission and allow us to support more charities with our Domain, Website, and other services.'
                  : `By donating you help drive ${siteConfig.name}'s mission.`}
            </p>
            {!isSupportingOrgSite() && (
              <p className="text-[20px] leading-[150%] text-center lato-font">
                {es
                  ? 'Su apoyo nos ayuda a mantener nuestras prácticas, presentaciones públicas y talleres abiertos a la comunidad.'
                  : 'Your support helps us keep our practices, public presentations and workshops open to the community.'}
              </p>
            )}
            {embedUrl ? (
              <div
                className="relative w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-lg overflow-hidden"
                role="region"
                aria-label="Donation form"
              >
                {/* CSS-only loading placeholder; the transparent Zeffy iframe
                    paints over it once the form loads. Purely decorative. */}
                <div
                  className="absolute inset-0 animate-pulse bg-gray-100 pointer-events-none motion-reduce:animate-none"
                  aria-hidden="true"
                />
                <iframe {...donationFormProps}></iframe>
              </div>
            ) : (
              hasDonateLink && (
                <a
                  href={donateLink}
                  {...(/^https:/i.test(donateLink)
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="w-full max-w-[400px] rounded-full flex items-center justify-center text-center px-[32px] py-[20px] text-white bg-[#1D6358] text-[22px] font-[600] lato-font hover:opacity-90"
                >
                  <span>
                    {es ? 'Donar a' : 'Donate to'}{' '}
                    <span className="whitespace-nowrap">{siteConfig.name}</span>
                  </span>
                </a>
              )
            )}
            {/* The charity's donation page is still to come: say so, as plain
                text, next to the email fallback (see PendingField). */}
            {!embedUrl && donationPending && (
              <PendingNote className="text-center text-[18px] text-gray-700 lato-font" />
            )}
            {!isSupportingOrgSite() && recognized501c3 && siteConfig.ein.trim() !== '' && (
              <p className="text-[16px] text-gray-700 text-center lato-font">
                {siteConfig.name}{' '}
                {es
                  ? 'es una organización sin fines de lucro 501(c)(3). Las contribuciones pueden ser deducibles de impuestos.'
                  : 'is a 501(c)(3) nonprofit. Contributions may be tax-deductible.'}
              </p>
            )}
          </div>

          {/* Shown whole and unflipped, so the photographer credit stays readable */}
          <div className="w-full lg:w-[50%] flex justify-center lg:order-first">
            <div className="relative w-full max-w-[400px] aspect-[800/1209] shadow-lg">
              <Image
                src={assetPath('/Images/support-free-for-charity.webp')}
                alt={
                  es
                    ? 'Una danzante carga a un bebé dormido en un rebozo mientras otros danzantes y un músico se mueven detrás de ella. Foto de Sasha Olivas'
                    : 'A dancer holding a sleeping baby in a wrap as dancers and a musician move behind her. Photo by Sasha Olivas'
                }
                fill
                className="object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Index

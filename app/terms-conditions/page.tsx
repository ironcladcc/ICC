"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Download } from "lucide-react"
import { useState, useEffect } from "react"

export default function TermsConditions() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleDownloadPDF = () => {
    const link = document.createElement("a")
    link.href = "/documents/ironclad-terms-conditions.pdf"
    link.download = "Ironclad-Terms-and-Conditions.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-white shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center cursor-pointer">
              <img
                src="/icc-logo.svg"
                alt="Ironclad Computing and Consulting"
                className="h-10 w-auto hover:scale-110 transition-transform duration-200"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                Services
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>

            <Button
              onClick={() => (window.location.href = "/#contact")}
              className="hidden md:block bg-[#1A2030] hover:bg-[#8CB0DC] hover:text-[#1A2030] text-white transform hover:scale-105 transition-all duration-200"
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t animate-in slide-in-from-top-2 duration-200">
              <nav className="flex flex-col space-y-4 p-4">
                <Link
                  href="/"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  href="/services"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Button
                  onClick={() => {
                    window.location.href = "/#contact"
                    setIsMobileMenuOpen(false)
                  }}
                  className="bg-[#1A2030] hover:bg-[#8CB0DC] hover:text-[#1A2030] text-white w-full"
                >
                  Contact Us
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url(/bg-tc.png)" }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A2030] mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Terms & <span className="text-[#8CB0DC]">Conditions</span>
          </h1>

          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            <Button
              onClick={handleDownloadPDF}
              className="bg-[#8CB0DC] hover:bg-[#1A2030] text-white px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 text-xl font-bold py-7"
            >
              
              Download PDF
            </Button>
          </div>

          <div className="prose prose-lg max-w-none animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <div className="text-[#1A2030] leading-relaxed space-y-8">
              <p className="text-lg">
                This Terms and Conditions Agreement (this "Agreement") is between Ironclad Computing and Consulting
                ("Ironclad"), a Texas corporate entity, and the person or entity designated as "Client" in a Service
                Level Agreement between such person and Ironclad ("Client").
              </p>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 1 - Definitions
                </h2>
                <p className="mb-4">
                  As used throughout this order, the following definitions apply unless otherwise specifically stated:
                </p>

                <div className="space-y-4 ml-4">
                  <p>
                    <strong>1.1</strong> "Excluded Services" means any effort, service, task, or assistance provided or
                    supplied by Ironclad, including, without limitation, any design, delivery, support, engineering,
                    installation, repair, maintenance, technical, consulting, or professional services, not set forth in
                    a Service Level Agreement.
                  </p>

                  <p>
                    <strong>1.2</strong> "Included Services" mean any service performed or provided as part of Client's
                    Service Level Agreement.
                  </p>

                  <p>
                    <strong>1.3</strong> "Work" means an Included Service, an Excluded Service, or both.
                  </p>

                  <p>
                    <strong>1.4</strong> "Effective Date" means the date upon which the later of the Ironclad and the
                    Client has signed the Service Level Agreement.
                  </p>

                  <p>
                    <strong>1.5</strong> "Service Level Agreement" means one or more certain Service Level Agreements
                    that Client and Ironclad may enter into from time to time, and that specifies, among other things,
                    prices, the scope of services and Work to be provided by Ironclad to Client, and the term of any
                    Included Services to be provided to Client.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 2 - Included Services and Excluded Services
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>2.1</strong> To request any Work, Client shall deliver a written request to Ironclad. If the
                    written request is for an Excluded Service, Ironclad may, at its sole option, accept the written
                    request and perform the Work.
                  </p>

                  <p>
                    <strong>2.2</strong> Ironclad may enter into license agreements on Client's behalf for the use of
                    hardware and software in conjunction with the Work, and the Client agrees to be bound by such
                    license agreements, regardless of whether Client actually executes such license agreements or
                    actually reviews such license agreements. Client shall at all times comply with any applicable
                    copyright, patent and intellectual property laws, codes, rules and regulations. The Client
                    acknowledges that, unless otherwise specified therein, all license agreements are non-exclusive and
                    it shall not reverse engineer, copy, share, transmit, or modify any licensed intellectual property,
                    or otherwise violate any such copyrights or licenses.
                  </p>

                  <p>
                    <strong>2.3</strong> Ironclad and Client understand that this Agreement is ongoing, and, to the
                    extent Client requests any Excluded Services and Ironclad accepts such Excluded Services, this
                    Agreement will govern those Excluded Services and/or Ironclad may request that Client enter into a
                    new or an Amended Service Level Agreement.
                  </p>

                  <p>
                    <strong>2.4</strong> Upon Client's written acceptance of the Service Level Agreement, Ironclad shall
                    provide all of the Included Services for Client during the term of the Agreement. In consideration
                    for Work completed by Ironclad, Client shall pay to Ironclad all fees as set forth in the Service
                    Level Agreement.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 3 - Excluded Services
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>3.1</strong> Although not an exclusive list of Excluded Services, and without limiting the
                    generality of the definition of Excluded Services, Included Services do not include:
                  </p>

                  <div className="ml-4 space-y-2">
                    <p>
                      <strong>3.1.1</strong> Parts, equipment or software for Client's systems which are not covered by
                      Ironclad warranty or support;
                    </p>
                    <p>
                      <strong>3.1.2</strong> The cost of any software, licenses, renewals, or upgrade fees of any kind
                      unless specified in the Service Level Agreement;
                    </p>
                    <p>
                      <strong>3.1.3</strong> The cost of any OEM, vendor, or manufacturer support or incident fees of
                      any kind;
                    </p>
                    <p>
                      <strong>3.1.4</strong> Failure due to acts of God, terrorism, telecommunications failures, fire,
                      casualty, flood, building modifications, power failures or other adverse environmental conditions
                      or factors;
                    </p>
                    <p>
                      <strong>3.1.5</strong> Service and repair made necessary by the alteration or modification of
                      equipment other than that authorized by Ironclad, including alterations, software installations or
                      modifications of equipment made by Client's employees or anyone other than Ironclad;
                    </p>
                    <p>
                      <strong>3.1.6</strong> Maintenance of applications and software packages, whether acquired from
                      Ironclad or any other source unless as specified in Service Level Agreement;
                    </p>
                    <p>
                      <strong>3.1.7</strong> Programming (modification of software code) and software maintenance unless
                      specified in a Service Level Agreement;
                    </p>
                    <p>
                      <strong>3.1.8</strong> Training and instruction of any kind;
                    </p>
                    <p>
                      <strong>3.1.9</strong> Replacement of parts on printers, screens or peripherals, scanners,
                      cameras, cell phones, smart phones nor any other specialized accessory; or
                    </p>
                    <p>
                      <strong>3.1.10</strong> Consumables or items designed to be expended or wear out, such as printer
                      maintenance kits, toner, ink, batteries, or paper.
                    </p>
                  </div>

                  <p>
                    <strong>3.2</strong> Client shall pay for all Excluded Services at the cost or rate which Ironclad
                    may set forth from time-to-time. Client understands that Excluded Services may be quoted and billed
                    separately from the Included Services. Ironclad is not obligated to provide a quote for such
                    Excluded Services prior to performance or billing, but may do so as a courtesy to Client.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 4 - Limit of Liability
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>4.1</strong> Client acknowledges that absolute security against all information or computer
                    related threats is not realistically achievable. Ironclad is not responsible for any breaches of
                    security, or resulting loss, damage or liability.
                  </p>

                  <p>
                    <strong>4.2</strong> In any event that any Work is carried out on Client's hardware, software,
                    equipment, processes and systems for any reason (whether planned, accidental or caused by unknown or
                    malicious means), Ironclad cannot be held liable for any loss, damage or liability resulting
                    therefrom.
                  </p>

                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-[#8CB0DC]">
                    <p>
                      <strong>4.3</strong> UNLESS EXPLICITLY STATED IN THIS AGREEMENT, IRONCLAD HEREBY DISCLAIMS ALL
                      WARRANTIES PROVIDED AT LAW OR IN EQUITY, INCLUDING (BUT NOT LIMITED TO) SUITABILITY,
                      MERCHANTABILITY, GOOD AND WORKMANLIKE QUALITY AND FITNESS FOR A PARTICULAR PURPOSE. NO WARRANTY
                      EXISTS AS TO ANY OF THE WORK, THE MATERIALS, LABOR, HARDWARE, SOFTWARE, EQUIPMENT, PROCESSES, OR
                      SYSTEMS PROVIDED UNDER THIS AGREEMENT. CLIENT WAIVES ALL CLAIMS FOR SPECIAL OR CONSEQUENTIAL
                      DAMAGES AGAINST IRONCLAD.
                    </p>
                  </div>

                  <p>
                    <strong>4.4</strong> Without limiting any other provision of this Section, Client acknowledges that
                    any addition, alteration or reconfiguration of any hardware or software previously installed by
                    Ironclad is at the Client's own risk, and that Ironclad has advised Client to seek competent
                    assistance in any such addition, alteration or reconfiguration.
                  </p>

                  <p>
                    <strong>4.5</strong> Client understands that any proposal, term sheet, letter of intent, or similar
                    document is not binding on Ironclad, and that Ironclad disclaims any representations, promises,
                    warranties, or guarantees made thereunder. Client further agrees and understands that any quote or
                    proposal by Ironclad is only valid for thirty (30) days unless later set forth in a Service Level
                    Agreement. Client represents that it has not relied upon any such proposal, term sheet, letter of
                    intent, or other similar document in entering into this Agreement and the Service Level Agreement,
                    that it has not relied upon any written or oral representation, warranty, promise, or guaranty not
                    contained in this Agreement or the Service Level Agreement, and that it has made its own
                    investigation into its technology requirements in making this Agreement.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 5 - Payment
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>5.1</strong> Client shall pay to Ironclad all amounts owed within thirty (30) days of
                    receipt of an invoice from Ironclad. All payments must be made in United States Dollars. In addition
                    to any other remedies under this Agreement, Ironclad shall charge Client, and Client agrees to pay,
                    10% interest on any amounts owed and unpaid after forty-five (45) days of receipt of an invoice from
                    Ironclad. In addition to any other remedies under this Agreement, Ironclad shall charge, and Client
                    agrees to pay, 20% interest on any amounts owed and unpaid after sixty (60) days of receipt of an
                    invoice from Ironclad. Client agrees to pay to Ironclad the sum of $45.00 for all returned checks.
                  </p>

                  <p>
                    <strong>5.2</strong> If Client increases the amount of the Included Services, Ironclad may increase
                    the fees set forth in Service Level Agreement by issuing an Amended Service Level Agreement or
                    require that Client execute a new Service Level Agreement, and may suspend performance of its
                    services (in addition to any other remedy to which it may be entitled) or related Work if Client
                    fails to pay the increased fees.
                  </p>

                  <p>
                    <strong>5.3</strong> Ironclad reserves the right to require the Client to deliver a deposit to
                    Ironclad prior to the initiation or acceptance of any Work.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 6 - Representations and Warranties
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>6.1</strong> Client makes the following representations and warranties: (i) that, if Client
                    is not a natural person, that Client is in good standing to transact business in the State of Texas;
                    (ii) that Client has the requisite authority to enter into this Agreement; (iii) that, if
                    applicable, the person signing this Agreement on behalf of Client is duly authorized to enter into
                    this Agreement; (iv) that, to the best of Client's knowledge, this Agreement, and any covenants,
                    warranties or representations under it, will not cause Client or Ironclad to violate any law, code,
                    ordinance or court order; (v) that nothing will prevent, restrict, or interfere with Ironclad's
                    performance of the Work, or will damage or injure Ironclad, Ironclad's employees and subcontractors,
                    or Ironclad's equipment (including, but not limited to, construction defects, insect infestation,
                    environmental hazards, fire code violations, mold, structural problems, or the existence of anything
                    or anyone whatsoever that violates any law of the State of Texas or the United States); (vi) that
                    this Agreement will not violate any other agreement to which Client is a party that would affect
                    Ironclad's rights or remedies under this Agreement; (vii) that this Agreement will not result in the
                    termination of any license, franchise, lease, permit or consent held by Client; (viii) that this
                    Agreement will not conflict with or result in a breach of Client's Articles of Incorporation or
                    Bylaws or any agreement or instrument to which Client is party or by which it or its property is
                    bound; and (ix) that Client has not encumbered or otherwise granted a lien or security interest
                    against any of the Collateral to any other person or entity.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 7 - Default and Remedies
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>7.1</strong> Ironclad will be in breach and default of this Agreement ("Event of Ironclad
                    Default") if Ironclad fails to substantially perform the Work that it may agree to perform for
                    Client as set forth by the Service Level Agreement. Upon the occurrence of an Event of Ironclad
                    Default, Client shall have the right to send Ironclad notice of such default and Ironclad shall have
                    fifteen (15) days from receipt of such notice to correct such default. If Ironclad fails to correct
                    such default, Client may exercise any of the following remedies: (i) terminate this Agreement; (ii)
                    receive a refund for sums paid for the Work which forms the basis of the Event of Ironclad Default;
                    or (iii) enforce any rights or remedies at law. Subject to the foregoing, under no circumstance may
                    Client withhold payment for Work which has been performed in a satisfactory manner because an Event
                    of Ironclad Default may exist from separate Work.
                  </p>

                  <p>
                    <strong>7.2</strong> Client will be in breach and default of this Agreement ("Event of Client
                    Default") if any of the following has occurred: (a) Client fails to perform each and every term,
                    condition, and covenant under this Agreement; (b) any of the warranties and representations made in
                    this Agreement by Client become false; or (c) Client prohibits or prevents Ironclad from completing
                    any Work, or causes (either directly or indirectly) Ironclad to fail to complete such Work. Client
                    shall immediately notify Ironclad of any Event of Client Default. Upon the occurrence of an Event of
                    Client Default, Ironclad may send Client notice of such Event of Client Default and Client shall
                    correct such Event of Client default within ten (10) days from the date such notice is sent. If
                    Client fails to correct such Event of Client Default, Ironclad may elect to exercise any of the
                    following remedies: (i) terminate this Agreement; (ii) cease performance of any of the Work; (iii)
                    enforce its contractual security agreement hereunder; or (iv) enforce any rights or remedies under
                    this Agreement, at law or in equity. These remedies are cumulative, and any exercise of such
                    remedies does not constitute an election of remedies. If this Agreement is placed in the hands of an
                    attorney for the purposes of collection or enforcement, Client shall pay to Ironclad any such
                    attorney's fees and expenses. Client agrees that Client will be solely responsible for any damages,
                    losses, liabilities, or other costs or expenses which may arise from, or relate to, Ironclad's
                    ceasing performance of any Work as a result of an Event of Client Default.
                  </p>

                  <p>
                    <strong>7.3</strong> If any dispute arises out of this Agreement, the parties agree that, prior to
                    the filing of any lawsuit, the parties shall promptly mediate the dispute in a good faith effort.
                    The mediation will be conducted by a mediator agreed upon by Ironclad and the Client, but if both
                    parties cannot agree, either party may petition a court of competent jurisdiction for appointment of
                    a mediator. Both parties shall pay one half of the mediator's fees and expenses.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 8 - Indemnity
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>8.1</strong> Client shall indemnify, defend and hold Ironclad harmless from any damages
                    (including, but not limited to, consequential, punitive, or otherwise), strict liability,
                    negligence, recklessness, malfeasance, costs, expenses, judgments, injuries, attorney's fees,
                    penalties, and/or fees arising or resulting from an Event of Client Default, or by any act or
                    omission of Client whatsoever (including, but not limited to, negligence, recklessness or
                    malfeasance of Client). The provisions of this Paragraph survive the termination of this Agreement.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 9 - Miscellaneous
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>9.1</strong> Client shall use all software in compliance with applicable U.S. Copyright
                    laws. Ironclad reserves the right to refuse to install or use unlicensed software. The Client
                    represents and warrants that all software it uses, and all uses thereof, are in compliance with all
                    relevant intellectual property laws.
                  </p>

                  <p>
                    <strong>9.2</strong> Client hereby acknowledges and agrees that, from time to time, some or all of
                    the Work may be done by independent subcontractors of Ironclad.
                  </p>

                  <p>
                    <strong>9.3</strong> Time is of the essence as to all matters contained in this Agreement.
                  </p>

                  <p>
                    <strong>9.4</strong> Any and all notices required to be given under this Agreement are void and of
                    no effect unless such notice is in writing and is delivered to the party to whom such notice is
                    directed, either in person or deposited in the United States mail, certified and return receipt
                    requested, postage prepaid, and delivered to such party at that party's address set forth below. Any
                    address may be changed by delivery of notice in accordance with these notice provisions.
                  </p>

                  <p>
                    <strong>9.5</strong> This Agreement shall be interpreted, construed and governed according to the
                    laws of the State of Texas. Venue hereof will be in Travis County, Texas for all purposes.
                  </p>

                  <p>
                    <strong>9.6</strong> If any of the provisions in this Agreement are held to be invalid, illegal, or
                    unenforceable in any respect, such invalidity, illegality, or unenforceability will not affect any
                    other provision thereof; and this Agreement will be construed as if such provision had never been
                    contained herein. Whenever the context requires, the gender of all words used in this Agreement
                    include the masculine, feminine, and neuter. This Agreement is binding upon and inures to the
                    benefit of the successors and assigns of Ironclad. Client has no right to assign this Agreement.
                    There are no third party beneficiaries of this Agreement.
                  </p>

                  <p>
                    <strong>9.7</strong> This Agreement constitutes the sole and only agreement of the parties hereto
                    and supersedes any prior understandings of written or oral agreements between the parties respecting
                    the within subject matter. All Service Level Agreement(s) are hereby incorporated by reference.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#1A2030] border-b-2 border-[#8CB0DC] pb-2 mb-4">
                  Section 10 - Limited Warranty
                </h2>
                <div className="space-y-4 ml-4">
                  <p>
                    <strong>10.1</strong> Subject to the terms and limitations contained in this Agreement, Ironclad
                    warrants that the Covered Data will not suffer a Data Loss during the Term (the "Warranty"). If
                    Client experiences such Data Loss of Covered Data, Ironclad will pay Client the lesser of: (a) the
                    cost to recreate such Covered Data; or (b) the fair market value of such Covered Data. For the
                    Warranty to apply, Client must notify Ironclad of a Data Loss within thirty (30) days of such Data
                    Loss.
                  </p>

                  <p>
                    <strong>10.2</strong> "Covered Data" means all computer files, unless excluded below, which Client
                    has saved in Client's partition, directory, or portion of Ironclad's servers during the Term. "Data
                    Loss" means an irreversible and unrecoverable deletion or loss of Covered Data due to Ironclad's own
                    negligence or intentional misconduct.
                  </p>

                  <p>
                    <strong>10.3</strong> The Warranty does not cover or include files, drivers, programs, software, or
                    data (whether or not it is Covered Data) that is: (a) pirated, or otherwise infringes on the
                    copyright of a third party; (b) inaccessible due to compatibility issues; (c) inaccessible due to
                    power or connection failures; (d) not stored on Ironclad's own servers; (e) in excess of Client's
                    storage allotment, or in violation of any reasonable protocols which Ironclad may establish for
                    server usage and configuration; (f) recoverable, whether on Ironclad's computers and servers,
                    Client's computers and servers, or a third party's computers and servers; or (g) deleted by Client.
                  </p>

                  <p>
                    <strong>10.4</strong> The Warranty does not cover any Data Loss (or any other loss of Covered Data)
                    that: (a) is due to Client's or any third party's negligence or intentional misconduct; (b) is due
                    to the failure or corruption of Client's hardware; (c) is due to hurricane, typhoon, earthquake,
                    nuclear risk or disaster, radiation, war or similar hostilities, acts of foreign enemies, civil war,
                    civil commotion, terrorism, or the actions of any government or public legal authority; (d) occurs
                    when Client is in default under any agreement between Client and Ironclad; (e) is due to Client's
                    deletion of such data; (f) is due to errors in transmitting, copying, or storing such data onto
                    Ironclad's servers; (g) occurs outside the term of this Agreement or the Service Level Agreement; or
                    (h) occurs for any reason other than Ironclad's negligence or intentional misconduct.
                  </p>

                  <p>
                    <strong>10.5</strong> The Warranty is void if any of the following occur: (a) Client is in default
                    under this Agreement; (b) Client has failed to make any payment within thirty (30) days of an
                    invoice issued by Ironclad; (c) Client fails to notify Ironclad of a Data Loss within 30 days of the
                    occurrence of such loss; (d) this Agreement is terminated; (e) Client violates any reasonable
                    protocols or limits on storage space, bandwidth, processor and memory usage as Ironclad has set
                    forth; or (f) Client or any third party has modified, disabled, reinstalled, added, or tampered with
                    any equipment, software, settings, drivers, programs, servers, connections, or processes related to
                    the operation, backup, communication, or recovery of Ironclad's servers, computers, communications
                    systems, or backup systems.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/icc-logo.svg"
                alt="Ironclad Computing and Consulting"
                className="h-12 w-auto hover:scale-110 transition-transform duration-200"
              />
            </div>

            {/* Navigation Links */}
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200">
                Home
              </Link>
              <Link
                href="/privacy-policy"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link href="/terms-conditions" className="text-[#8CB0DC] font-medium transition-colors duration-200">
                Terms & Conditions
              </Link>
            </div>

            {/* Contact Information */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-[#1A2030] hover:text-[#8CB0DC] transition-colors duration-200 cursor-pointer">
                <img src="/icons/phone.svg" alt="Phone" className="w-5 h-5" />
                <span className="font-medium">+1 512 426 8408</span>
              </div>
              <div className="flex items-center space-x-2 text-[#1A2030] hover:text-[#8CB0DC] transition-colors duration-200 cursor-pointer">
                <img src="/icons/mail.svg" alt="Email" className="w-5 h-5" />
                <span className="font-medium">geoff@ironcladcc.com</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-[#1A2030] opacity-70 font-medium">© 2025 Ironclad. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

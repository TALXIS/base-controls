export const SALES_FORM = `<form>
  <tabs>
    <tab name="deal" showlabel="true" expanded="true">
      <labels><label description="Deal" languagecode="1033" /></labels>
      <columns>
        <column width="50%">
          <sections>
            <section name="customer" showlabel="true" columns="1">
              <labels><label description="Customer" languagecode="1033" /></labels>
              <rows>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Name" languagecode="1033" /></labels>
                    <control id="name" datafieldname="name" />
                  </cell>
                </row>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Phone" languagecode="1033" /></labels>
                    <control id="telephone1" datafieldname="telephone1" />
                  </cell>
                </row>
              </rows>
            </section>
          </sections>
        </column>
        <column width="50%">
          <sections>
            <section name="opportunity" showlabel="true" columns="1">
              <labels><label description="Opportunity" languagecode="1033" /></labels>
              <rows>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Stage" languagecode="1033" /></labels>
                    <control id="stage" datafieldname="stage" />
                  </cell>
                </row>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Machines" languagecode="1033" /></labels>
                    <control id="machines" datafieldname="machines" />
                  </cell>
                </row>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Deal value" languagecode="1033" /></labels>
                    <control id="value" datafieldname="value" />
                  </cell>
                </row>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Closes on" languagecode="1033" /></labels>
                    <control id="closes" datafieldname="closes" />
                  </cell>
                </row>
              </rows>
            </section>
          </sections>
        </column>
      </columns>
    </tab>
  </tabs>
</form>`

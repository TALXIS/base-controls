export const SERVICE_FORM = `<form>
  <tabs>
    <tab name="repair" showlabel="true" expanded="true">
      <labels><label description="Repair" languagecode="1033" /></labels>
      <columns>
        <column width="100%">
          <sections>
            <section name="fault" showlabel="true" columns="11">
              <labels><label description="At the customer" languagecode="1033" /></labels>
              <rows>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Customer" languagecode="1033" /></labels>
                    <control id="name" datafieldname="name" />
                  </cell>
                  <cell showlabel="true">
                    <labels><label description="Machines" languagecode="1033" /></labels>
                    <control id="machines" datafieldname="machines" />
                  </cell>
                </row>
                <row>
                  <cell showlabel="true" colspan="2">
                    <labels><label description="What is wrong" languagecode="1033" /></labels>
                    <control id="fault" datafieldname="fault" />
                  </cell>
                </row>
              </rows>
            </section>
          </sections>
        </column>
      </columns>
    </tab>
    <tab name="visits" showlabel="true" expanded="true">
      <labels><label description="Visits" languagecode="1033" /></labels>
      <columns>
        <column width="100%">
          <sections>
            <section name="visits" showlabel="true" columns="11">
              <labels><label description="Visits" languagecode="1033" /></labels>
              <rows>
                <row>
                  <cell showlabel="true">
                    <labels><label description="Last visit" languagecode="1033" /></labels>
                    <control id="lastvisit" datafieldname="lastvisit" />
                  </cell>
                  <cell showlabel="true">
                    <labels><label description="Next visit" languagecode="1033" /></labels>
                    <control id="nextvisit" datafieldname="nextvisit" />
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

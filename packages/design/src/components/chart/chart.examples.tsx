import { examples } from "../../contract.ts";
import { Table } from "../table/table.tsx";
import { Chart, type ChartColumn, ChartColumns, ChartLines } from "./chart.tsx";

const days: ChartColumn[] = [
  { value: 33, part: 2, read: ["Nov 30", "33 runs", "2 failed"], date: "Nov 30" },
  { value: 38, part: 3, read: ["Dec 1", "38 runs", "3 failed"] },
  { value: 32, part: 1, read: ["Dec 2", "32 runs", "1 failed"] },
  { value: 17, part: 1, read: ["Dec 3", "17 runs", "1 failed"] },
  { value: 36, read: ["Dec 4", "36 runs", "0 failed"] },
  { value: 12, read: ["Dec 5", "12 runs", "0 failed"] },
  { value: 11, part: 1, read: ["Dec 6", "11 runs", "1 failed"] },
  { value: 38, part: 2, read: ["Dec 7", "38 runs", "2 failed"], apart: true },
  {
    value: 33,
    part: 11,
    read: ["Dec 8", "33 runs", "11 failed"],
    date: "Dec 8",
    failed: "11 failed",
  },
  { value: 29, part: 1, read: ["Dec 9", "29 runs", "1 failed"] },
  { value: 37, read: ["Dec 10", "37 runs", "0 failed"] },
  { value: 17, part: 6, read: ["Dec 11", "17 runs", "6 failed"] },
  { value: 8, part: 1, read: ["Dec 12", "8 runs", "1 failed"] },
  { value: 12, part: 1, read: ["Dec 13", "12 runs", "1 failed"] },
  { value: 24, part: 2, read: ["Dec 14", "24 runs", "2 failed"], apart: true },
  { value: 41, part: 6, read: ["Dec 15", "41 runs", "6 failed"], text: 41 },
  { value: 39, part: 1, read: ["Dec 16", "39 runs", "1 failed"] },
  { value: 23, part: 1, read: ["Dec 17", "23 runs", "1 failed"] },
  { value: 27, part: 1, read: ["Dec 18", "27 runs", "1 failed"] },
  { value: 14, part: 1, read: ["Dec 19", "14 runs", "1 failed"] },
  { value: 20, read: ["Dec 20", "20 runs", "0 failed"] },
  { value: 21, read: ["Dec 21", "21 runs", "0 failed"], apart: true },
  { value: 20, part: 1, read: ["Dec 22", "20 runs", "1 failed"] },
  { value: 41, part: 1, read: ["Dec 23", "41 runs", "1 failed"] },
  { value: 34, part: 1, read: ["Dec 24", "34 runs", "1 failed"] },
  { value: 35, part: 2, read: ["Dec 25", "35 runs", "2 failed"] },
  { value: 10, read: ["Dec 26", "10 runs", "0 failed"] },
  {
    value: 17,
    part: 1,
    read: ["Dec 27, so far", "17 runs", "1 failed"],
    text: 17,
    date: "Dec 27",
    note: "so far",
    open: true,
  },
];
const winterRuns = [
  ["Nov 30", 33, 2],
  ["Dec 1", 38, 3],
  ["Dec 2", 32, 1],
  ["Dec 3", 17, 1],
  ["Dec 4", 36, 0],
  ["Dec 5", 12, 0],
  ["Dec 6", 11, 1],
  ["Dec 7", 38, 2],
  ["Dec 8", 33, 11],
  ["Dec 9", 29, 1],
  ["Dec 10", 37, 0],
  ["Dec 11", 17, 6],
  ["Dec 12", 8, 1],
  ["Dec 13", 12, 1],
  ["Dec 14", 24, 2],
  ["Dec 15", 41, 6],
  ["Dec 16", 39, 1],
  ["Dec 17", 23, 1],
  ["Dec 18", 27, 1],
  ["Dec 19", 14, 1],
  ["Dec 20", 20, 0],
  ["Dec 21", 21, 0],
  ["Dec 22", 20, 1],
  ["Dec 23", 41, 1],
  ["Dec 24", 34, 1],
  ["Dec 25", 35, 2],
  ["Dec 26", 10, 0],
  ["Dec 27", 17, 1],
];
const summer: ChartColumn[] = [
  { value: 0, read: ["Jul 20", "0 runs", "0 failed"], date: "Jul 20" },
  { value: 0, read: ["Jul 21", "0 runs", "0 failed"] },
  { value: 0, read: ["Jul 22", "0 runs", "0 failed"] },
  { value: 0, read: ["Jul 23", "0 runs", "0 failed"] },
  { value: 0, read: ["Jul 24", "0 runs", "0 failed"] },
  { value: 0, read: ["Jul 25", "0 runs", "0 failed"] },
  { value: 0, read: ["Jul 26", "0 runs", "0 failed"] },
  { value: 16, part: 1, read: ["Jul 27", "16 runs", "1 failed"], apart: true },
  { value: 18, part: 1, read: ["Jul 28", "18 runs", "1 failed"] },
  { value: 16, part: 1, read: ["Jul 29", "16 runs", "1 failed"] },
  { value: 19, part: 1, read: ["Jul 30", "19 runs", "1 failed"] },
  { value: 9, read: ["Jul 31", "9 runs", "0 failed"] },
  { value: 5, read: ["Aug 1", "5 runs", "0 failed"] },
  { value: 8, read: ["Aug 2", "8 runs", "0 failed"] },
  { value: 21, part: 1, read: ["Aug 3", "21 runs", "1 failed"], apart: true },
  { value: 10, read: ["Aug 4", "10 runs", "0 failed"] },
  { value: null, read: ["Aug 5", "no count"], date: "Aug 5", note: "no count" },
  { value: 22, part: 2, read: ["Aug 6", "22 runs", "2 failed"], text: 22 },
  { value: 22, part: 1, read: ["Aug 7", "22 runs", "1 failed"] },
  { value: 7, part: 1, read: ["Aug 8", "7 runs", "1 failed"] },
  { value: 7, part: 1, read: ["Aug 9", "7 runs", "1 failed"] },
  { value: 15, read: ["Aug 10", "15 runs", "0 failed"], apart: true },
  { value: 19, part: 1, read: ["Aug 11", "19 runs", "1 failed"] },
  { value: 13, read: ["Aug 12", "13 runs", "0 failed"] },
  { value: 16, part: 5, read: ["Aug 13", "16 runs", "5 failed"] },
  { value: 18, part: 1, read: ["Aug 14", "18 runs", "1 failed"] },
  { value: 6, read: ["Aug 15", "6 runs", "0 failed"] },
  { value: 7, read: ["Aug 16", "7 runs", "0 failed"], text: 7, date: "Aug 16" },
];
const summerRuns = [
  ["Jul 20", 0, 0],
  ["Jul 21", 0, 0],
  ["Jul 22", 0, 0],
  ["Jul 23", 0, 0],
  ["Jul 24", 0, 0],
  ["Jul 25", 0, 0],
  ["Jul 26", 0, 0],
  ["Jul 27", 16, 1],
  ["Jul 28", 18, 1],
  ["Jul 29", 16, 1],
  ["Jul 30", 19, 1],
  ["Jul 31", 9, 0],
  ["Aug 1", 5, 0],
  ["Aug 2", 8, 0],
  ["Aug 3", 21, 1],
  ["Aug 4", 10, 0],
  ["Aug 5", "no count", "no count"],
  ["Aug 6", 22, 2],
  ["Aug 7", 22, 1],
  ["Aug 8", 7, 1],
  ["Aug 9", 7, 1],
  ["Aug 10", 15, 0],
  ["Aug 11", 19, 1],
  ["Aug 12", 13, 0],
  ["Aug 13", 16, 5],
  ["Aug 14", 18, 1],
  ["Aug 15", 6, 0],
  ["Aug 16", 7, 0],
];
const tokens = [
  ["Oct 5", "0.4", "3.2", "1.9", "0.8"],
  ["Oct 12", "0.6", "3.6", "1.7", "0.9"],
  ["Oct 19", "0.5", "2.9", "2.1", "1.2"],
  ["Oct 26", "1.1", "3.4", "1.6", "0.9"],
  ["Nov 2", "1.8", "4.1", "1.4", "0.7"],
  ["Nov 9", "2.4", "3.8", "1.5", "1.0"],
  ["Nov 16", "2.2", "3.3", "1.2", "5.8"],
  ["Nov 23", "3.1", "3.6", "1.3", "2.1"],
  ["Nov 30", "4.6", "2.7", "0.9", "1.2"],
  ["Dec 7", "5.2", "2.9", "1.1", "1.4"],
  ["Dec 14", "7.9", "2.4", "0.6", "1.6"],
  ["Dec 21", "9.4", "2.6", "0.7", "1.5"],
];

export default examples([
  {
    name: "Runs a day",
    about:
      "Point at a day, and its words stand at the end of the title. The highest and the last day have their number on them, and today is hollow because it isn't over.",
    react: (
      <Chart
        title="Runs a day"
        text="719 runs, 90 more than in the 28 days before. 48 failed, the most on Dec 8."
        tableLabel="All 28 days"
        table={
          <Table aria-label="Runs a day">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col" data-align="end">
                  Runs
                </th>
                <th scope="col" data-align="end">
                  Failed
                </th>
              </tr>
            </thead>
            <tbody>
              {winterRuns.map(([day, runs, failed]) => (
                <tr key={day}>
                  <th scope="row">{day}</th>
                  <td data-align="end">{runs}</td>
                  <td data-align="end">{failed}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        }
      >
        <ChartColumns
          aria-label="Runs a day, Nov 30 to Dec 27, and how many failed"
          columns={days}
        />
      </Chart>
    ),
    html: `<figure class="fp-chart">
  <figcaption>
    <h3>Runs a day</h3>
    <p>719 runs, 90 more than in the 28 days before. 48 failed, the most on Dec 8.</p>
  </figcaption>
  <div class="fp-chart-columns" role="img" aria-label="Runs a day, Nov 30 to Dec 27, and how many failed" style="--fp-chart-max:41">
    <div style="--fp-chart-value:33;--fp-chart-part:2"><p><span>Nov 30</span> <span>33 runs</span> <em>2 failed</em></p><span>Nov 30</span></div>
    <div style="--fp-chart-value:38;--fp-chart-part:3"><p><span>Dec 1</span> <span>38 runs</span> <em>3 failed</em></p></div>
    <div style="--fp-chart-value:32;--fp-chart-part:1"><p><span>Dec 2</span> <span>32 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:17;--fp-chart-part:1"><p><span>Dec 3</span> <span>17 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:36"><p><span>Dec 4</span> <span>36 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:12"><p><span>Dec 5</span> <span>12 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:11;--fp-chart-part:1"><p><span>Dec 6</span> <span>11 runs</span> <em>1 failed</em></p></div>
    <div data-apart style="--fp-chart-value:38;--fp-chart-part:2"><p><span>Dec 7</span> <span>38 runs</span> <em>2 failed</em></p></div>
    <div style="--fp-chart-value:33;--fp-chart-part:11"><p><span>Dec 8</span> <span>33 runs</span> <em>11 failed</em></p><span>Dec 8 <em>11 failed</em></span></div>
    <div style="--fp-chart-value:29;--fp-chart-part:1"><p><span>Dec 9</span> <span>29 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:37"><p><span>Dec 10</span> <span>37 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:17;--fp-chart-part:6"><p><span>Dec 11</span> <span>17 runs</span> <em>6 failed</em></p></div>
    <div style="--fp-chart-value:8;--fp-chart-part:1"><p><span>Dec 12</span> <span>8 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:12;--fp-chart-part:1"><p><span>Dec 13</span> <span>12 runs</span> <em>1 failed</em></p></div>
    <div data-apart style="--fp-chart-value:24;--fp-chart-part:2"><p><span>Dec 14</span> <span>24 runs</span> <em>2 failed</em></p></div>
    <div style="--fp-chart-value:41;--fp-chart-part:6"><p><span>Dec 15</span> <span>41 runs</span> <em>6 failed</em></p><b>41</b></div>
    <div style="--fp-chart-value:39;--fp-chart-part:1"><p><span>Dec 16</span> <span>39 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:23;--fp-chart-part:1"><p><span>Dec 17</span> <span>23 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:27;--fp-chart-part:1"><p><span>Dec 18</span> <span>27 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:14;--fp-chart-part:1"><p><span>Dec 19</span> <span>14 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:20"><p><span>Dec 20</span> <span>20 runs</span> <span>0 failed</span></p></div>
    <div data-apart style="--fp-chart-value:21"><p><span>Dec 21</span> <span>21 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:20;--fp-chart-part:1"><p><span>Dec 22</span> <span>20 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:41;--fp-chart-part:1"><p><span>Dec 23</span> <span>41 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:34;--fp-chart-part:1"><p><span>Dec 24</span> <span>34 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:35;--fp-chart-part:2"><p><span>Dec 25</span> <span>35 runs</span> <em>2 failed</em></p></div>
    <div style="--fp-chart-value:10"><p><span>Dec 26</span> <span>10 runs</span> <span>0 failed</span></p></div>
    <div data-open style="--fp-chart-value:17;--fp-chart-part:1"><p><span>Dec 27, so far</span> <span>17 runs</span> <em>1 failed</em></p><b>17</b><span>Dec 27 <small>so far</small></span></div>
  </div>
  <details class="fp-details">
    <summary class="fp-details-summary">All 28 days</summary>
    <div class="fp-details-body">
      <div class="fp-table" role="group" tabindex="0" aria-label="Runs a day"><table>
        <thead><tr><th scope="col">Day</th><th scope="col" data-align="end">Runs</th><th scope="col" data-align="end">Failed</th></tr></thead>
        <tbody>
          <tr><th scope="row">Nov 30</th><td data-align="end">33</td><td data-align="end">2</td></tr>
          <tr><th scope="row">Dec 1</th><td data-align="end">38</td><td data-align="end">3</td></tr>
          <tr><th scope="row">Dec 2</th><td data-align="end">32</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 3</th><td data-align="end">17</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 4</th><td data-align="end">36</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Dec 5</th><td data-align="end">12</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Dec 6</th><td data-align="end">11</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 7</th><td data-align="end">38</td><td data-align="end">2</td></tr>
          <tr><th scope="row">Dec 8</th><td data-align="end">33</td><td data-align="end">11</td></tr>
          <tr><th scope="row">Dec 9</th><td data-align="end">29</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 10</th><td data-align="end">37</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Dec 11</th><td data-align="end">17</td><td data-align="end">6</td></tr>
          <tr><th scope="row">Dec 12</th><td data-align="end">8</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 13</th><td data-align="end">12</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 14</th><td data-align="end">24</td><td data-align="end">2</td></tr>
          <tr><th scope="row">Dec 15</th><td data-align="end">41</td><td data-align="end">6</td></tr>
          <tr><th scope="row">Dec 16</th><td data-align="end">39</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 17</th><td data-align="end">23</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 18</th><td data-align="end">27</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 19</th><td data-align="end">14</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 20</th><td data-align="end">20</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Dec 21</th><td data-align="end">21</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Dec 22</th><td data-align="end">20</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 23</th><td data-align="end">41</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 24</th><td data-align="end">34</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Dec 25</th><td data-align="end">35</td><td data-align="end">2</td></tr>
          <tr><th scope="row">Dec 26</th><td data-align="end">10</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Dec 27</th><td data-align="end">17</td><td data-align="end">1</td></tr>
        </tbody>
      </table></div>
    </div>
  </details>
</figure>`,
  },
  {
    name: "In a rail, with a limit",
    about:
      "28 days fill a rail. A `limit` is a line across the drawing. Nobody counted on Aug 5, so the line under the days stops there, and that is not the same as the days with 0.",
    frame: { "data-place": "rail" },
    react: (
      <Chart
        title="Runs a day in summer"
        text="3 days after the holiday went over the limit."
        tableLabel="All 28 days"
        table={
          <Table aria-label="Runs a day in summer">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col" data-align="end">
                  Runs
                </th>
                <th scope="col" data-align="end">
                  Failed
                </th>
              </tr>
            </thead>
            <tbody>
              {summerRuns.map(([day, runs, failed]) => (
                <tr key={day}>
                  <th scope="row">{day}</th>
                  <td data-align="end">{runs}</td>
                  <td data-align="end">{failed}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        }
      >
        <ChartColumns
          aria-label="Runs a day, Jul 20 to Aug 16, against the limit of 20, without Aug 5"
          columns={summer}
          limit={{ value: 20, text: "Limit 20" }}
          height={5}
        />
      </Chart>
    ),
    html: `<figure class="fp-chart">
  <figcaption>
    <h3>Runs a day in summer</h3>
    <p>3 days after the holiday went over the limit.</p>
  </figcaption>
  <div class="fp-chart-columns" role="img" aria-label="Runs a day, Jul 20 to Aug 16, against the limit of 20, without Aug 5" style="--fp-chart-max:22;--fp-chart-height:5">
    <span class="fp-chart-limit" style="--fp-chart-value:20">Limit 20</span>
    <div style="--fp-chart-value:0"><p><span>Jul 20</span> <span>0 runs</span> <span>0 failed</span></p><span>Jul 20</span></div>
    <div style="--fp-chart-value:0"><p><span>Jul 21</span> <span>0 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:0"><p><span>Jul 22</span> <span>0 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:0"><p><span>Jul 23</span> <span>0 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:0"><p><span>Jul 24</span> <span>0 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:0"><p><span>Jul 25</span> <span>0 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:0"><p><span>Jul 26</span> <span>0 runs</span> <span>0 failed</span></p></div>
    <div data-apart style="--fp-chart-value:16;--fp-chart-part:1"><p><span>Jul 27</span> <span>16 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:18;--fp-chart-part:1"><p><span>Jul 28</span> <span>18 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:16;--fp-chart-part:1"><p><span>Jul 29</span> <span>16 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:19;--fp-chart-part:1"><p><span>Jul 30</span> <span>19 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:9"><p><span>Jul 31</span> <span>9 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:5"><p><span>Aug 1</span> <span>5 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:8"><p><span>Aug 2</span> <span>8 runs</span> <span>0 failed</span></p></div>
    <div data-apart style="--fp-chart-value:21;--fp-chart-part:1"><p><span>Aug 3</span> <span>21 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:10"><p><span>Aug 4</span> <span>10 runs</span> <span>0 failed</span></p></div>
    <div data-none><p><span>Aug 5</span> <span>no count</span></p><span>Aug 5 <small>no count</small></span></div>
    <div style="--fp-chart-value:22;--fp-chart-part:2"><p><span>Aug 6</span> <span>22 runs</span> <em>2 failed</em></p><b>22</b></div>
    <div style="--fp-chart-value:22;--fp-chart-part:1"><p><span>Aug 7</span> <span>22 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:7;--fp-chart-part:1"><p><span>Aug 8</span> <span>7 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:7;--fp-chart-part:1"><p><span>Aug 9</span> <span>7 runs</span> <em>1 failed</em></p></div>
    <div data-apart style="--fp-chart-value:15"><p><span>Aug 10</span> <span>15 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:19;--fp-chart-part:1"><p><span>Aug 11</span> <span>19 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:13"><p><span>Aug 12</span> <span>13 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:16;--fp-chart-part:5"><p><span>Aug 13</span> <span>16 runs</span> <em>5 failed</em></p></div>
    <div style="--fp-chart-value:18;--fp-chart-part:1"><p><span>Aug 14</span> <span>18 runs</span> <em>1 failed</em></p></div>
    <div style="--fp-chart-value:6"><p><span>Aug 15</span> <span>6 runs</span> <span>0 failed</span></p></div>
    <div style="--fp-chart-value:7"><p><span>Aug 16</span> <span>7 runs</span> <span>0 failed</span></p><b>7</b><span>Aug 16</span></div>
  </div>
  <details class="fp-details">
    <summary class="fp-details-summary">All 28 days</summary>
    <div class="fp-details-body">
      <div class="fp-table" role="group" tabindex="0" aria-label="Runs a day in summer"><table>
        <thead><tr><th scope="col">Day</th><th scope="col" data-align="end">Runs</th><th scope="col" data-align="end">Failed</th></tr></thead>
        <tbody>
          <tr><th scope="row">Jul 20</th><td data-align="end">0</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Jul 21</th><td data-align="end">0</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Jul 22</th><td data-align="end">0</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Jul 23</th><td data-align="end">0</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Jul 24</th><td data-align="end">0</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Jul 25</th><td data-align="end">0</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Jul 26</th><td data-align="end">0</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Jul 27</th><td data-align="end">16</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Jul 28</th><td data-align="end">18</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Jul 29</th><td data-align="end">16</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Jul 30</th><td data-align="end">19</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Jul 31</th><td data-align="end">9</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Aug 1</th><td data-align="end">5</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Aug 2</th><td data-align="end">8</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Aug 3</th><td data-align="end">21</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Aug 4</th><td data-align="end">10</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Aug 5</th><td data-align="end">no count</td><td data-align="end">no count</td></tr>
          <tr><th scope="row">Aug 6</th><td data-align="end">22</td><td data-align="end">2</td></tr>
          <tr><th scope="row">Aug 7</th><td data-align="end">22</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Aug 8</th><td data-align="end">7</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Aug 9</th><td data-align="end">7</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Aug 10</th><td data-align="end">15</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Aug 11</th><td data-align="end">19</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Aug 12</th><td data-align="end">13</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Aug 13</th><td data-align="end">16</td><td data-align="end">5</td></tr>
          <tr><th scope="row">Aug 14</th><td data-align="end">18</td><td data-align="end">1</td></tr>
          <tr><th scope="row">Aug 15</th><td data-align="end">6</td><td data-align="end">0</td></tr>
          <tr><th scope="row">Aug 16</th><td data-align="end">7</td><td data-align="end">0</td></tr>
        </tbody>
      </table></div>
    </div>
  </details>
</figure>`,
  },
  {
    name: "4 lines",
    about:
      "Each line is named where it ends. Names that would touch are moved apart, and a thin line leads to them. The first is ink and lies on top: it's the one the sentence is about.",
    react: (
      <Chart
        title="Tokens a week, in millions"
        text="Most of it now goes to fireproof-design. The peak in November is errands."
        tableLabel="All 12 weeks"
        table={
          <Table aria-label="Tokens a week, in millions">
            <thead>
              <tr>
                <th scope="col">Week of</th>
                <th scope="col" data-align="end">
                  fireproof-design
                </th>
                <th scope="col" data-align="end">
                  small-parts
                </th>
                <th scope="col" data-align="end">
                  slow-weather
                </th>
                <th scope="col" data-align="end">
                  errands
                </th>
              </tr>
            </thead>
            <tbody>
              {tokens.map(([week, design, parts, weather, errands]) => (
                <tr key={week}>
                  <th scope="row">{week}</th>
                  <td data-align="end">{design}</td>
                  <td data-align="end">{parts}</td>
                  <td data-align="end">{weather}</td>
                  <td data-align="end">{errands}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        }
      >
        <ChartLines
          aria-label="Tokens a week for 4 projects, Oct 5 to Dec 21"
          series={[
            {
              name: "fireproof-design",
              values: [0.4, 0.6, 0.5, 1.1, 1.8, 2.4, 2.2, 3.1, 4.6, 5.2, 7.9, 9.4],
              text: 9.4,
            },
            {
              name: "small-parts",
              values: [3.2, 3.6, 2.9, 3.4, 4.1, 3.8, 3.3, 3.6, 2.7, 2.9, 2.4, 2.6],
              text: 2.6,
            },
            {
              name: "slow-weather",
              values: [1.9, 1.7, 2.1, 1.6, 1.4, 1.5, 1.2, 1.3, 0.9, 1.1, 0.6, 0.7],
              text: 0.7,
            },
            {
              name: "errands",
              values: [0.8, 0.9, 1.2, 0.9, 0.7, 1, 5.8, 2.1, 1.2, 1.4, 1.6, 1.5],
              text: 1.5,
              mark: { at: 6, text: 5.8 },
            },
          ]}
          start="Oct 5"
          end="Dec 21"
        />
      </Chart>
    ),
    html: `<figure class="fp-chart">
  <figcaption>
    <h3>Tokens a week, in millions</h3>
    <p>Most of it now goes to fireproof-design. The peak in November is errands.</p>
  </figcaption>
  <div class="fp-chart-lines" role="img" aria-label="Tokens a week for 4 projects, Oct 5 to Dec 21" style="--fp-chart-max:9.4">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <g data-series="4"><path d="M0 91.49L9.09 90.43L18.18 87.23L27.27 90.43L36.36 92.55L45.45 89.36L54.55 38.3L63.64 77.66L72.73 87.23L81.82 85.11L90.91 82.98L100 84.04"/><path d="M0 91.49L9.09 90.43L18.18 87.23L27.27 90.43L36.36 92.55L45.45 89.36L54.55 38.3L63.64 77.66L72.73 87.23L81.82 85.11L90.91 82.98L100 84.04"/></g>
      <g data-series="3"><path d="M0 79.79L9.09 81.91L18.18 77.66L27.27 82.98L36.36 85.11L45.45 84.04L54.55 87.23L63.64 86.17L72.73 90.43L81.82 88.3L90.91 93.62L100 92.55"/><path d="M0 79.79L9.09 81.91L18.18 77.66L27.27 82.98L36.36 85.11L45.45 84.04L54.55 87.23L63.64 86.17L72.73 90.43L81.82 88.3L90.91 93.62L100 92.55"/></g>
      <g data-series="2"><path d="M0 65.96L9.09 61.7L18.18 69.15L27.27 63.83L36.36 56.38L45.45 59.57L54.55 64.89L63.64 61.7L72.73 71.28L81.82 69.15L90.91 74.47L100 72.34"/><path d="M0 65.96L9.09 61.7L18.18 69.15L27.27 63.83L36.36 56.38L45.45 59.57L54.55 64.89L63.64 61.7L72.73 71.28L81.82 69.15L90.91 74.47L100 72.34"/></g>
      <g data-series="1"><path d="M0 95.74L9.09 93.62L18.18 94.68L27.27 88.3L36.36 80.85L45.45 74.47L54.55 76.6L63.64 67.02L72.73 51.06L81.82 44.68L90.91 15.96L100 0"/><path d="M0 95.74L9.09 93.62L18.18 94.68L27.27 88.3L36.36 80.85L45.45 74.47L54.55 76.6L63.64 67.02L72.73 51.06L81.82 44.68L90.91 15.96L100 0"/></g>
    </svg>
    <b style="--fp-chart-x:54.55;--fp-chart-value:5.8">5.8</b>
    <p data-series="1" style="--fp-chart-value:9.4"><b>9.4</b> <span>fireproof-design</span></p>
    <p data-series="2" style="--fp-chart-value:2.6;--fp-chart-shift:-0.181"><b>2.6</b> <span>small-parts</span></p>
    <p data-series="3" style="--fp-chart-value:0.7;--fp-chart-shift:0.404"><b>0.7</b> <span>slow-weather</span></p>
    <p data-series="4" style="--fp-chart-value:1.5"><b>1.5</b> <span>errands</span></p>
    <span>Oct 5</span> <span>Dec 21</span>
  </div>
  <details class="fp-details">
    <summary class="fp-details-summary">All 12 weeks</summary>
    <div class="fp-details-body">
      <div class="fp-table" role="group" tabindex="0" aria-label="Tokens a week, in millions"><table>
        <thead><tr><th scope="col">Week of</th><th scope="col" data-align="end">fireproof-design</th><th scope="col" data-align="end">small-parts</th><th scope="col" data-align="end">slow-weather</th><th scope="col" data-align="end">errands</th></tr></thead>
        <tbody>
          <tr><th scope="row">Oct 5</th><td data-align="end">0.4</td><td data-align="end">3.2</td><td data-align="end">1.9</td><td data-align="end">0.8</td></tr>
          <tr><th scope="row">Oct 12</th><td data-align="end">0.6</td><td data-align="end">3.6</td><td data-align="end">1.7</td><td data-align="end">0.9</td></tr>
          <tr><th scope="row">Oct 19</th><td data-align="end">0.5</td><td data-align="end">2.9</td><td data-align="end">2.1</td><td data-align="end">1.2</td></tr>
          <tr><th scope="row">Oct 26</th><td data-align="end">1.1</td><td data-align="end">3.4</td><td data-align="end">1.6</td><td data-align="end">0.9</td></tr>
          <tr><th scope="row">Nov 2</th><td data-align="end">1.8</td><td data-align="end">4.1</td><td data-align="end">1.4</td><td data-align="end">0.7</td></tr>
          <tr><th scope="row">Nov 9</th><td data-align="end">2.4</td><td data-align="end">3.8</td><td data-align="end">1.5</td><td data-align="end">1.0</td></tr>
          <tr><th scope="row">Nov 16</th><td data-align="end">2.2</td><td data-align="end">3.3</td><td data-align="end">1.2</td><td data-align="end">5.8</td></tr>
          <tr><th scope="row">Nov 23</th><td data-align="end">3.1</td><td data-align="end">3.6</td><td data-align="end">1.3</td><td data-align="end">2.1</td></tr>
          <tr><th scope="row">Nov 30</th><td data-align="end">4.6</td><td data-align="end">2.7</td><td data-align="end">0.9</td><td data-align="end">1.2</td></tr>
          <tr><th scope="row">Dec 7</th><td data-align="end">5.2</td><td data-align="end">2.9</td><td data-align="end">1.1</td><td data-align="end">1.4</td></tr>
          <tr><th scope="row">Dec 14</th><td data-align="end">7.9</td><td data-align="end">2.4</td><td data-align="end">0.6</td><td data-align="end">1.6</td></tr>
          <tr><th scope="row">Dec 21</th><td data-align="end">9.4</td><td data-align="end">2.6</td><td data-align="end">0.7</td><td data-align="end">1.5</td></tr>
        </tbody>
      </table></div>
    </div>
  </details>
</figure>`,
  },
  {
    name: "Against the time before",
    about:
      "What it is compared with is gray, with `rest`. The days that are still to come are `null`, so the line of this week ends early.",
    frame: { "data-place": "rail" },
    react: (
      <Chart
        title="Runs this week"
        text="116 by Thursday, 11 fewer than last week."
        tableLabel="All 7 days"
        table={
          <Table aria-label="Runs a day, this week and last week">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col" data-align="end">
                  This week
                </th>
                <th scope="col" data-align="end">
                  Last week
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Mon", 21, 24],
                ["Tue", 20, 41],
                ["Wed", 41, 39],
                ["Thu", 34, 23],
                ["Fri", "Not yet", 27],
                ["Sat", "Not yet", 14],
                ["Sun", "Not yet", 20],
              ].map(([day, now, before]) => (
                <tr key={day}>
                  <th scope="row">{day}</th>
                  <td data-align="end">{now}</td>
                  <td data-align="end">{before}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        }
      >
        <ChartLines
          aria-label="Runs a day from Monday to Sunday, this week until Thursday, and last week"
          series={[
            { name: "This week", values: [21, 20, 41, 34, null, null, null], text: 34 },
            { name: "Last week", values: [24, 41, 39, 23, 27, 14, 20], text: 20, rest: true },
          ]}
          start="Mon"
          end="Sun"
          height={5}
        />
      </Chart>
    ),
    html: `<figure class="fp-chart">
  <figcaption>
    <h3>Runs this week</h3>
    <p>116 by Thursday, 11 fewer than last week.</p>
  </figcaption>
  <div class="fp-chart-lines" role="img" aria-label="Runs a day from Monday to Sunday, this week until Thursday, and last week" style="--fp-chart-max:41;--fp-chart-height:5">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <g data-series="rest"><path d="M0 41.46L16.67 0L33.33 4.88L50 43.9L66.67 34.15L83.33 65.85L100 51.22"/><path d="M0 41.46L16.67 0L33.33 4.88L50 43.9L66.67 34.15L83.33 65.85L100 51.22"/></g>
      <g data-series="1"><path d="M0 48.78L16.67 51.22L33.33 0L50 17.07"/><path d="M0 48.78L16.67 51.22L33.33 0L50 17.07"/></g>
    </svg>
    <i data-series="1" style="--fp-chart-x:50;--fp-chart-value:34"></i>
    <p data-series="1" data-early style="--fp-chart-value:34"><b>34</b> <span>This week</span></p>
    <p data-series="rest" style="--fp-chart-value:20"><b>20</b> <span>Last week</span></p>
    <span>Mon</span> <span>Sun</span>
  </div>
  <details class="fp-details">
    <summary class="fp-details-summary">All 7 days</summary>
    <div class="fp-details-body">
      <div class="fp-table" role="group" tabindex="0" aria-label="Runs a day, this week and last week"><table>
        <thead><tr><th scope="col">Day</th><th scope="col" data-align="end">This week</th><th scope="col" data-align="end">Last week</th></tr></thead>
        <tbody>
          <tr><th scope="row">Mon</th><td data-align="end">21</td><td data-align="end">24</td></tr>
          <tr><th scope="row">Tue</th><td data-align="end">20</td><td data-align="end">41</td></tr>
          <tr><th scope="row">Wed</th><td data-align="end">41</td><td data-align="end">39</td></tr>
          <tr><th scope="row">Thu</th><td data-align="end">34</td><td data-align="end">23</td></tr>
          <tr><th scope="row">Fri</th><td data-align="end">Not yet</td><td data-align="end">27</td></tr>
          <tr><th scope="row">Sat</th><td data-align="end">Not yet</td><td data-align="end">14</td></tr>
          <tr><th scope="row">Sun</th><td data-align="end">Not yet</td><td data-align="end">20</td></tr>
        </tbody>
      </table></div>
    </div>
  </details>
</figure>`,
  },
  {
    name: "1 line",
    about: "The title says what it is, so it needs no name.",
    react: (
      <Chart
        title="What is on the disk, in GB"
        text="460 more than in January. There is room for 360 more."
        tableLabel="All 12 months"
        table={
          <Table aria-label="What is on the disk, in GB">
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col" data-align="end">
                  GB
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Jan", "1,180"],
                ["Feb", "1,214"],
                ["Mar", "1,236"],
                ["Apr", "1,290"],
                ["May", "1,312"],
                ["Jun", "1,298"],
                ["Jul", "1,345"],
                ["Aug", "1,402"],
                ["Sep", "1,455"],
                ["Oct", "1,498"],
                ["Nov", "1,571"],
                ["Dec", "1,640"],
              ].map(([month, size]) => (
                <tr key={month}>
                  <th scope="row">{month}</th>
                  <td data-align="end">{size}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        }
      >
        <ChartLines
          aria-label="What is on the disk each month, January to December"
          series={[
            {
              values: [1180, 1214, 1236, 1290, 1312, 1298, 1345, 1402, 1455, 1498, 1571, 1640],
              text: "1,640",
            },
          ]}
          start="Jan"
          end="Dec"
        />
      </Chart>
    ),
    html: `<figure class="fp-chart">
  <figcaption>
    <h3>What is on the disk, in GB</h3>
    <p>460 more than in January. There is room for 360 more.</p>
  </figcaption>
  <div class="fp-chart-lines" role="img" aria-label="What is on the disk each month, January to December" style="--fp-chart-max:1640">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <g data-series="1"><path d="M0 28.05L9.09 25.98L18.18 24.63L27.27 21.34L36.36 20L45.45 20.85L54.55 17.99L63.64 14.51L72.73 11.28L81.82 8.66L90.91 4.21L100 0"/></g>
    </svg>
    <p data-series="1" style="--fp-chart-value:1640"><b>1,640</b></p>
    <span>Jan</span> <span>Dec</span>
  </div>
  <details class="fp-details">
    <summary class="fp-details-summary">All 12 months</summary>
    <div class="fp-details-body">
      <div class="fp-table" role="group" tabindex="0" aria-label="What is on the disk, in GB"><table>
        <thead><tr><th scope="col">Month</th><th scope="col" data-align="end">GB</th></tr></thead>
        <tbody>
          <tr><th scope="row">Jan</th><td data-align="end">1,180</td></tr>
          <tr><th scope="row">Feb</th><td data-align="end">1,214</td></tr>
          <tr><th scope="row">Mar</th><td data-align="end">1,236</td></tr>
          <tr><th scope="row">Apr</th><td data-align="end">1,290</td></tr>
          <tr><th scope="row">May</th><td data-align="end">1,312</td></tr>
          <tr><th scope="row">Jun</th><td data-align="end">1,298</td></tr>
          <tr><th scope="row">Jul</th><td data-align="end">1,345</td></tr>
          <tr><th scope="row">Aug</th><td data-align="end">1,402</td></tr>
          <tr><th scope="row">Sep</th><td data-align="end">1,455</td></tr>
          <tr><th scope="row">Oct</th><td data-align="end">1,498</td></tr>
          <tr><th scope="row">Nov</th><td data-align="end">1,571</td></tr>
          <tr><th scope="row">Dec</th><td data-align="end">1,640</td></tr>
        </tbody>
      </table></div>
    </div>
  </details>
</figure>`,
  },
]);

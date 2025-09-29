import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, TrendingUp } from 'lucide-react';
import { useDashboardStore } from '../store/useDashboardStore';

const D3ChartWidget = ({ widget }) => {
  const svgRef = useRef();
  const switchChartType = useDashboardStore(state => state.switchChartType);

  const margin = { top: 20, right: 30, bottom: 40, left: 40 };

  useEffect(() => {
    if (!widget.data || widget.data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const container = svgRef.current.parentElement;
    const width = container.clientWidth - margin.left - margin.right;
    const height = container.clientHeight - margin.top - margin.bottom;

    if (width <= 0 || height <= 0) return;

    const g = svg
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3.scaleBand()
      .domain(widget.data.map(d => d.name))
      .range([0, width])
      .padding(0.1);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(widget.data, d => d.value)])
      .range([height, 0]);

    // Axes
    const xAxis = g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale));

    const yAxis = g.append('g')
      .call(d3.axisLeft(yScale));

    // Chart rendering based on type
    if (widget.chartType === 'bar') {
      // Bar chart
      const bars = g.selectAll('.bar')
        .data(widget.data)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', d => xScale(d.name))
        .attr('width', xScale.bandwidth())
        .attr('y', height)
        .attr('height', 0)
        .attr('fill', 'hsl(var(--chart-1))');

      // Animate bars
      bars.transition()
        .duration(800)
        .ease(d3.easeBackOut)
        .attr('y', d => yScale(d.value))
        .attr('height', d => height - yScale(d.value));

      // Add value labels
      const labels = g.selectAll('.label')
        .data(widget.data)
        .enter()
        .append('text')
        .attr('class', 'label')
        .attr('x', d => xScale(d.name) + xScale.bandwidth() / 2)
        .attr('y', height)
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .attr('fill', 'hsl(var(--foreground))')
        .text(d => d.value);

      labels.transition()
        .duration(800)
        .delay(400)
        .attr('y', d => yScale(d.value) - 5);

    } else if (widget.chartType === 'line') {
      // Line chart
      const line = d3.line()
        .x(d => xScale(d.name) + xScale.bandwidth() / 2)
        .y(d => yScale(d.value))
        .curve(d3.curveMonotoneX);

      const path = g.append('path')
        .datum(widget.data)
        .attr('fill', 'none')
        .attr('stroke', 'hsl(var(--chart-2))')
        .attr('stroke-width', 3)
        .attr('d', line);

      // Animate line drawing
      const totalLength = path.node().getTotalLength();
      path
        .attr('stroke-dasharray', totalLength + ' ' + totalLength)
        .attr('stroke-dashoffset', totalLength)
        .transition()
        .duration(1200)
        .ease(d3.easeLinear)
        .attr('stroke-dashoffset', 0);

      // Add dots
      const dots = g.selectAll('.dot')
        .data(widget.data)
        .enter()
        .append('circle')
        .attr('class', 'dot')
        .attr('cx', d => xScale(d.name) + xScale.bandwidth() / 2)
        .attr('cy', d => yScale(d.value))
        .attr('r', 0)
        .attr('fill', 'hsl(var(--chart-2))');

      dots.transition()
        .duration(600)
        .delay((d, i) => i * 100 + 600)
        .attr('r', 4);

      // Add value labels
      const labels = g.selectAll('.label')
        .data(widget.data)
        .enter()
        .append('text')
        .attr('class', 'label')
        .attr('x', d => xScale(d.name) + xScale.bandwidth() / 2)
        .attr('y', d => yScale(d.value) - 10)
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .attr('fill', 'hsl(var(--foreground))')
        .attr('opacity', 0)
        .text(d => d.value);

      labels.transition()
        .duration(400)
        .delay((d, i) => i * 100 + 800)
        .attr('opacity', 1);
    }

    // Style axes
    xAxis.selectAll('text')
      .attr('fill', 'hsl(var(--muted-foreground))')
      .attr('font-size', '12px');

    yAxis.selectAll('text')
      .attr('fill', 'hsl(var(--muted-foreground))')
      .attr('font-size', '12px');

    xAxis.selectAll('path, line')
      .attr('stroke', 'hsl(var(--border))');

    yAxis.selectAll('path, line')
      .attr('stroke', 'hsl(var(--border))');

  }, [widget.data, widget.chartType]);

  const handleChartTypeSwitch = () => {
    const newType = widget.chartType === 'bar' ? 'line' : 'bar';
    switchChartType(widget.i, newType);
  };

  return (
    <Card className="h-full w-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">D3.js Chart</CardTitle>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleChartTypeSwitch}
            className="h-6 w-6 p-0"
            title={`Switch to ${widget.chartType === 'bar' ? 'line' : 'bar'} chart`}
          >
            {widget.chartType === 'bar' ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <BarChart3 className="h-3 w-3" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0 h-[calc(100%-60px)]">
        <div className="w-full h-full">
          <svg ref={svgRef} className="w-full h-full"></svg>
        </div>
      </CardContent>
    </Card>
  );
};

export default D3ChartWidget;
